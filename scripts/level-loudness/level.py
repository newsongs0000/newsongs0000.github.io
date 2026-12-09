"""Bring movements to the same loudness, and fade the ones that start or end in mid-sound (see README.md).

    python3 scripts/level-loudness/level.py [--apply] [PATH ...]

PATH: MP3 / MP4 files, or folders searched for them (local/ folders are skipped); assets/ by default. Without
--apply it only reports. With --apply it rewrites, in place, each file that is more than TOLERANCE LU off TARGET or
starts or ends in mid-sound (its first / last 0.1 s would be louder than EDGE dBFS at TARGET):
  - one fixed gain to TARGET LUFS, corrected once if the limiter took some loudness;
  - a limiter at CEILING dBFS (sample peak) for the peaks the gain pushes over, delay compensated, so the timing of
    the lyrics doesn't move;
  - a FADE_IN s fade in if it starts in mid-sound, a FADE_OUT s fade out if it ends in mid-sound;
  - MP3: LAME at the original's average bitrate (ABR), so the size stays about the same; the cover picture and the
    tags are copied. MP4: the audio re-encoded as AAC at its bitrate, the video copied as it is;
  - the tag TAG, so later runs leave the file alone (a second pass would only lose quality).
The duration stays the same. Needs ffmpeg (with libmp3lame) only.
"""
import json, os, re, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

TARGET, TOLERANCE = -18.0, 1.5  # LUFS, LU
CEILING = -1.5                  # dBFS, sample peak
EDGE = -40.0                    # dBFS, RMS of the first / last 0.1 s once at TARGET
FADE_IN, FADE_OUT = 0.3, 1.5    # seconds
TAG = 'level_loudness'          # its value: f'{TARGET} LUFS'


def run(args):
    return subprocess.run(args, capture_output=True, text=True)


def ffmpeg_stderr(*args):
    return run(['ffmpeg', '-nostdin', '-hide_banner', *args, '-f', 'null', '-']).stderr


def media_files(paths):
    for p in map(Path, paths):
        if p.is_file():
            yield p
        else:
            yield from sorted(f for f in p.rglob('*') if f.suffix.lower() in ('.mp3', '.mp4') and 'local' not in f.parts)


def loudness(f):
    """Integrated loudness (LUFS) and true peak (dBFS)."""
    err = ffmpeg_stderr('-i', str(f), '-vn', '-af', 'ebur128=peak=true')
    s = err[err.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))


def edge_rms(f, head, dur):
    """RMS level (dBFS) of the first (head) or last 0.1 s. Cut from the decoded audio (atrim), as seeking from the end
    of an MP3 (-sseof) can land in the encoder's padding"""
    trim = 'atrim=end=0.1' if head else f'atrim=start={max(0.0, dur - 0.1):.3f}'
    err = ffmpeg_stderr('-i', str(f), '-vn', '-af', f'{trim},astats=measure_overall=RMS_level:measure_perchannel=0')
    m = re.findall(r'RMS level dB:\s*(-?[\d.]+|-inf)', err)
    return float(m[-1]) if m and m[-1] != '-inf' else -120.0


def probe(f, select, entries):
    out = run(['ffprobe', '-v', 'error', '-select_streams', select, '-show_entries', entries, '-of', 'json', str(f)]).stdout
    return json.loads(out).get('streams', [])


def duration(f):
    return float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)]).stdout)


def tag(f):
    tags = json.loads(run(['ffprobe', '-v', 'error', '-show_entries', 'format_tags', '-of', 'json', str(f)]).stdout)
    return {k.lower(): v for k, v in tags.get('format', {}).get('tags', {}).items()}.get(TAG)


def measure(f):
    m = dict(file=str(f), done=tag(f))
    if m['done']:  # leveled already
        m['todo'] = False
        return m
    i, tp = loudness(f)
    dur = duration(f)
    m.update(I=i, TP=tp, head=edge_rms(f, True, dur), tail=edge_rms(f, False, dur))
    # Mid-sound: the edge would be louder than EDGE once the gain to TARGET is applied
    m['fade_in'], m['fade_out'] = m['head'] + TARGET - i > EDGE, m['tail'] + TARGET - i > EDGE
    m['todo'] = abs(i - TARGET) > TOLERANCE or m['fade_in'] or m['fade_out']
    return m


AAC = 'aac_at' if 'aac_at' in run(['ffmpeg', '-hide_banner', '-encoders']).stdout else 'aac'


def encode(src, dst, gain, m, dur, kbps):
    af = [f'volume={gain:.2f}dB', f'alimiter=limit={10 ** (CEILING / 20):.4f}:level=0:attack=5:release=80:latency=1']
    if m['fade_in']:
        af.append(f'afade=t=in:d={FADE_IN}')
    if m['fade_out']:
        af.append(f'afade=t=out:st={dur - FADE_OUT:.3f}:d={FADE_OUT}')
    if src.suffix.lower() == '.mp4':  # the audio alone (the video is added afterwards, see level)
        args = ['-map', '0:a:0', '-c:a', AAC, '-b:a', f'{kbps}k']
    else:                             # the audio alone (the cover is added afterwards, see level)
        args = ['-map', '0:a:0', '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', '-abr', '1']
    p = run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(src), '-af', ','.join(af), *args, str(dst)])
    if p.returncode:
        raise RuntimeError(f'{src}: {p.stderr}')


def level(m, tmp):
    src = Path(m['file'])
    dur = duration(src)
    kbps = max(64, round(int(probe(src, 'a:0', 'stream=bit_rate')[0]['bit_rate']) / 8000) * 8)
    out = tmp / f"{abs(hash(m['file']))}{'.m4a' if src.suffix.lower() == '.mp4' else '.mp3'}"
    gain = TARGET - m['I']
    encode(src, out, gain, m, dur, kbps)
    i, tp = loudness(out)
    if abs(i - TARGET) > 0.3:
        gain += TARGET - i
        encode(src, out, gain, m, dur, kbps)
        i, tp = loudness(out)
    # The original's video, or cover picture (if any), and tags around the new audio, with TAG. Two steps, because an
    # audio filter together with a copied cover stream can hang ffmpeg
    video = ['-map', '1:v:0'] if probe(src, 'v', 'stream=codec_type') else []
    mux = (['-movflags', '+faststart+use_metadata_tags'] if src.suffix.lower() == '.mp4' else ['-id3v2_version', '3'])
    final = tmp / ('f' + src.name)
    p = run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(out), '-i', str(src), *video, '-map', '0:a:0',
             '-map_metadata', '1', '-metadata', f'{TAG}={TARGET} LUFS', '-c', 'copy', *mux, str(final)])
    if p.returncode:
        raise RuntimeError(f'{src}: {p.stderr}')
    out.unlink()
    if abs(duration(final) - dur) > 0.05:
        raise RuntimeError(f'{src}: the duration changed from {dur:.3f} to {duration(final):.3f} s; left as it was')
    shutil.move(final, src)
    return dict(m, gain=round(gain, 2), I_new=i, TP_new=tp)


def main():
    args = sys.argv[1:]
    apply = '--apply' in args
    paths = [a for a in args if a != '--apply'] or ['assets']
    files = list(media_files(paths))
    with ThreadPoolExecutor(max(1, (os.cpu_count() or 2) // 2)) as ex:
        measured = list(ex.map(measure, files))
    for m in measured:
        if m['done']:
            print(f"done  ({TAG}: {m['done']})  {m['file']}")
            continue
        fades = ('in ' if m['fade_in'] else '   ') + ('out' if m['fade_out'] else '   ')
        print(f"{'LEVEL' if m['todo'] else 'ok   '} {m['I']:6.1f} LUFS  TP {m['TP']:5.1f}  fade {fades}  {m['file']}")
    todo = [m for m in measured if m['todo']]
    print(f'{len(todo)} of {len(measured)} files to level (target {TARGET} LUFS ± {TOLERANCE} LU)')
    if not apply or not todo:
        return
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(max(1, (os.cpu_count() or 2) // 2)) as ex:
        for r in ex.map(lambda m: level(m, Path(tmp)), todo):
            print(f"leveled {r['file']}: {r['I']:.1f} -> {r['I_new']:.1f} LUFS (gain {r['gain']:+.1f} dB), "
                  f"TP {r['TP_new']:.1f} dBFS")


if __name__ == '__main__':
    main()
