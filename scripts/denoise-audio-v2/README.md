# denoise-audio-v2

Scripts that remove the whines and reduce the hiss in `assets/Handel/MessiahChinese/*.mp3`. They replace the
notch filters of [../denoise-audio](../denoise-audio/README.md) for these files. Run everything from the repository
root.

Requirements: [ffmpeg](https://ffmpeg.org/) with libmp3lame, and Python 3 with NumPy (`spectrogram.py` also needs
matplotlib).

| Script | Does |
| --- | --- |
| [clean.py](clean.py) | The whole job: decode, remove the whines, reduce the hiss, encode once (same length, same tags) |
| [whine.py](whine.py) | Whine removal by tracking and subtraction; run alone it prints what it finds in a file |
| [dehiss.py](dehiss.py) | Hiss reduction (STFT noise suppressor); run alone it prints the estimated hiss level per minute |
| [declick.py](declick.py) | Click and crackle removal for LP rips (AR detection + least-squares repair); optional lead-in silence |
| [verify.py](verify.py) | Compares originals with results: length, alignment, peaks, tags, remaining whine, hiss and music levels |
| [spectrogram.py](spectrogram.py) | Zoomed spectrogram PNG of a time and frequency range, with a free FFT size |
| [common.py](common.py) | Shared code: ffmpeg decode/encode, exact complex baseband of a band, filters |

## What the noise is

Measured on the original files (the Bilibili download, commit `4a0bb5e`):

- **Two whines that wobble.** One sits at about 6420–6460 Hz, the other at 15590–15630 Hz; the exact centre
  differs per chapter. Their frequency swings about ±22 Hz twice a second: a smooth FM with a period of 0.500 s.
  Both whines follow the same FM, the 15.6 kHz one mirrored. Each also carries sidebands from mains hum,
  49.9 Hz apart (±50, ±100 … ±300 Hz). They are about −48 dBFS, 30–45 dB above the music around them, and
  mostly in the left channel (about 15 dB weaker in the right). They appear in long stretches of every chapter
  (for example Chapter 2, 0–392 s), and stop and start with a number. In some numbers they are 20–30 dB weaker
  and hidden under the music most of the time.
- **Hiss.** A flat (white) floor from about 1.5 kHz up to the codec's cut-off near 17 kHz. In the pauses between
  numbers it is about −95 dBFS per bin of a 4096-point FFT, or about −67 dBFS rms. The left and right channels
  are uncorrelated. It is masked under music and heard in soft passages and pauses as a steady "shhh".

Why the first attempt left noise behind: notch filters at fixed frequencies must be wide to cover the wobble, and
the centre they assume can be 20 Hz off (Chapter 9's whine is at 6424 Hz, not 6440). They also cut only the
±50 Hz sidebands. `verify.py` on those files shows sidebands still 8–15 dB above their surroundings: the remaining
"high-pitched noise". The notches also cut a hole in the music under them (about 120 Hz wide at 6.4 kHz and
more at 15.6 kHz, in every chapter, whether the whine is there or not), and they leave the hiss untouched.

Two things in the originals are deliberately left alone. Faint wobbling lines at 16.05–16.15 kHz sit at about
−100 dBFS; they do not share either whine's FM, so they are probably codec artifacts. The rise below 300 Hz in the
pauses is room tone and hum, not hiss.

## How it is removed

**Whines** ([whine.py](whine.py), details in its docstring). Each family's band (centre ±400 Hz) is taken to
complex baseband, and its carrier is tracked frame by frame.

- **Presence:** the track repeats every 0.5 s where the whine is present, and music never does that.
- **Quiet whine:** in some numbers the whine is 20–30 dB weaker (for example Chapter 3, 300–405 s, and
  Chapter 9, 330–470 s), and music outshines it inside the tracker's search range. A second pass searches only
  the range the carrier covered in the first pass, and scores over 8 s instead of 2 s. A singer's vibrato on a
  harmonic near the whine scores up to 0.5 there, so the threshold is 0.55.
- **Guide:** in each present stretch, the clearest band (usually the left channel at 6.4 kHz) supplies the FM
  for all four bands.
- **Demodulation:** after demodulating with the refined carrier phase, the carrier and all its sidebands become
  fixed spectral lines.
- **Subtraction:** each line is extracted with a ±3 Hz low-pass, put back on its moving trajectory, and
  subtracted.

Only a few Hz around each line's path is touched. No notch hole is left, and no delay is added.

**Hiss** ([dehiss.py](dehiss.py)):

- **Analysis:** STFT with 2048-point Hann windows and 75 % overlap; the output equals the input exactly at unity
  gain.
- **Noise estimate:** per 1/6-octave band, by minimum statistics over 6 s, ignoring digital silence. It is capped
  by a white-noise model and by the file's own low (10th percentile) level +6 dB. Without these caps, long dense
  choruses would be taken for noise.
- **Gain:** Wiener gain with a decision-directed SNR estimate, which avoids twinkling "musical noise". Left and
  right share one gain, so the stereo image does not wander.
- **Limit:** at most 18 dB of reduction above 2 kHz, easing to 4 dB below 250 Hz.

## Workflow

Start from the **original** files, not from the notch-filtered ones: those already lost the music beside the
notches, and every MP3 generation loses a little more.

```sh
# 1. the originals, from git, into a scratch directory
mkdir -p /tmp/messiah-orig
for i in 1 2 3 4 5 6 7 8 9; do
  git show 4a0bb5e:assets/Handel/MessiahChinese/Chapter$i.mp3 > /tmp/messiah-orig/Chapter$i.mp3
done

# 2. clean (about 1-1.5 min per 20-minute chapter on an M4 Pro, up to 4.5 GB of memory for the longest chapter;
#    run at most two in parallel on a 24 GB machine)
python3 scripts/denoise-audio-v2/clean.py --out-dir /tmp/messiah-clean /tmp/messiah-orig/Chapter*.mp3

# 3. verify (exits with 1 if a check fails), then copy over the assets (git keeps the old files)
python3 scripts/denoise-audio-v2/verify.py /tmp/messiah-orig /tmp/messiah-clean
cp /tmp/messiah-clean/*.mp3 assets/Handel/MessiahChinese/
```

Options of `clean.py`: `--reduction DB` (hiss, default 18; 0 skips it), `--no-whine`, `--whine HZ` (repeatable;
default 6440 and 15600, each searched ±90 Hz), `--quality` (LAME VBR, default 2).

To look at a result, for example the 6.4 kHz whine before and after:

```sh
python3 scripts/denoise-audio-v2/spectrogram.py /tmp/w.png 100 110 6100 6800 \
  /tmp/messiah-orig/Chapter2.mp3 assets/Handel/MessiahChinese/Chapter2.mp3
```

## What verify.py checks

- The decoded length is identical to the sample, so the `*.timing.js` files stay valid, and the alignment lag is 0.
- No samples reach full scale, and the tags are unchanged.
- The whine's carrier and sidebands (offsets 0, ±1 … ±6 × 49.9 Hz) in the result are at most 3 dB above their
  surroundings ±25 Hz, measured in the long-term spectrum after demodulating with the phase tracked in the
  original.
- Levels per band in the quietest 5 % of frames (where the hiss reduction shows), in the middle frames and in
  the loudest 10 %. On the loudest frames' strong components (bins at least 20 dB above the quiet level, i.e.
  music), every band up to 15.2 kHz except the two whine bands changes by at most 0.5 dB.

Results for the files now in `assets/Handel/MessiahChinese` (all checks pass):

| Chapter | Whine present | Strongest whine line, original → result | Hiss 8–12 kHz, quiet frames | Music change |
| --- | --- | --- | --- | --- |
| 1 | 222 s | +38 → −2.3 dB | −10.0 dB | ≤ 0.38 dB |
| 2 | 393 s | +43 → −2.3 dB | −2.5 dB | ≤ 0.30 dB |
| 3 | 694 s | +41 → −2.2 dB | −4.7 dB | ≤ 0.32 dB |
| 4 | 682 s | +38 → −0.3 dB | −1.1 dB | ≤ 0.08 dB |
| 5 | 275 s | +44 → −0.8 dB | −12.5 dB | ≤ 0.33 dB |
| 6 | 412 s | +40 → −3.2 dB | −0.8 dB | ≤ 0.23 dB |
| 7 | 515 s | +40 → −2.5 dB | −1.7 dB | ≤ 0.27 dB |
| 8 | 357 s | +40 → −2.7 dB | −3.8 dB | ≤ 0.38 dB |
| 9 | 510 s | +39 → −2.7 dB | −1.1 dB | ≤ 0.29 dB |

The quiet-frame column is the quietest 5 % of frames, which are mostly soft music, so it understates the
effect. In the pauses themselves the hiss drops by 16–18 dB from 2 to 12 kHz, and by 10–13 dB above that
(measured in Chapter 2). For comparison, `verify.py` on the notch-filtered files these replace still finds
the ±100 to ±250 Hz sidebands 8–15 dB above their surroundings.

## Christmas carols (`assets/Christmas`)

Run on 2026-12-05. `whine.py` finds no whine in any of the files, so `--no-whine` is used.

- **`FavoriteCarols` (the 1962 LP):** a steady vinyl hiss floor of about −89 to −98 dBFS per bin, like the
  MessiahChinese hiss. `clean.py --no-whine` was run on the Internet Archive track MP3s (the files that were in
  git). In quiet passages the hiss went down by 2–13 dB at 12–15 kHz, and in the lead-in grooves by up to 16 dB
  above 2 kHz. Loudness changed by at most 0.1 LUFS. Bands I and III–XII pass `verify.py` (music change at most
  0.47 dB). **Band II (What Child Is This?) was left unchanged:** it lost 0.7–0.8 dB of the faint 12–15 kHz
  components of the solo voice, the same at `--reduction` 18, 12 and 9, which fails the 0.5 dB check.
  - The Internet Archive also has the lossless 96 kHz/24-bit side FLACs. Cutting the bands from them and matching
    the MP3s worked (correlation ≥ 0.996, the MP3s are the FLAC + 8.2 dB on side 1 and + 8.7 dB on side 2), but
    the FLAC has clicks the MP3s lack (band I: 16 samples over full scale after that gain, against a peak of 0.89
    in the MP3), so `encode_mp3` had to lower the whole band by 3.6 dB. The resampled FLAC also sits half a sample
    from the MP3, so `verify.py` reports lags of −1. That route was dropped.
- **`FavoriteCarolsChinese` (YouTube):** no hiss to remove (−103 to −155 dBFS per bin above 2 kHz in the quiet
  frames). The "tones" `find_tones.py` reports at 1–3 kHz are held notes; the only line above 4 kHz is a −89 dBFS
  line at 9.6 kHz in Chapter 6, far below hearing. Run from the original downloads (same gain and resampling as the
  files in git), `dehiss` found nothing to take but took up to 0.9 dB of bass from soft accompaniment, and 5 of 11
  files failed `verify.py`. These files were left unchanged.

## LP clicks (`Mozart/Requiem`, `Verdi/Requiem`, `Handel/Messiah`)

Run on 2026-12-13, after a report of noise at the start of Mozart's Chapter 2 and at 14 s. The hiss step of
2026-11-18 (`afftdn`) leaves clicks alone. In Mozart's Chapter 2, `declick.py` repaired 2,386 gaps in the left
channel and 3,651 in the right (about 500 and 770 a minute), the clicks mostly 1–4 samples long, some in bursts
(at 14.27–14.31 s, a dozen in 30 ms). Its first 2.9 s are the needle in the lead-in groove: crackle and rumble
only, the music starts at 2.915 s.

ffmpeg's `adeclick` was tried first: with its defaults it changes 1.6 % of all samples in 5,300 places; at
`t=6`–`10` it leaves most of the 14.28 s burst. [declick.py](declick.py) repairs 0.24 % / 0.37 % of the samples,
and nothing else.

**Which files.** First-pass detections a minute (K = 5, left/right) in the originals: Mozart 280–840, Verdi
110–630, Messiah 6–95 (clean recordings: 0–8). The Messiah music is clean (0.2–5 bursts a minute, mostly in
near-silence), but five of its bands start in crackling lead-in groove (Ch3: 172 clicks up to −14 dBFS in the first
8 s; Ch7: 197 up to −16; Ch9: 57 up to −21; Ch6: 14 up to −31; Ch4: 5 up to −30), and Ch3 ends with three pops
up to −13 dBFS. Messiah Ch1, 2, 5 and 8 were left unchanged.

**Originals.** Mozart and Messiah: the Internet Archive files from the backup mirror (commits `2cd8f6d` and
`0d7025c` there; `git --git-dir=<backup> show <commit>:<path>`), with `--hiss` to redo the 2026-11-18 step (that
recipe applied to each original reproduces the file it replaced to −52 … −63 dB, lag 0). Verdi: the files in git,
which never had a hiss step.

```sh
python3 scripts/denoise-audio-v2/declick.py ORIG/Chapter2.mp3 OUT/Chapter2.mp3 \
  --tags assets/Mozart/Requiem/Chapter2.mp3 --hiss --lowpass 16500 --silence-until 2.85 --fade-ms 60
```

| File | Options besides `--tags` (fades in ms) |
| --- | --- |
| Mozart 1 | `--hiss --lowpass 16500 --silence-until 1.94 --fade-ms 400 --silence-from 2051.08 --fade-out-ms 1000` |
| Mozart 2 | `--hiss --lowpass 16500 --silence-until 2.85 --fade-ms 60` |
| Mozart 3 | `--hiss --lowpass 16500 --silence-until 0.15 --fade-ms 350` |
| Mozart 4 | `--hiss --lowpass 16500 --silence-until 1.72 --fade-ms 400 --silence-from 118.26 --fade-out-ms 1000` |
| Mozart 5 | `--hiss --lowpass 16500 --silence-until 0.54 --fade-ms 400 --silence-from 414.44 --fade-out-ms 1000` |
| Mozart 6 | `--hiss --lowpass 16500 --silence-until 2.22 --fade-ms 400 --silence-from 693.0 --fade-out-ms 1000` |
| Verdi 1 | `--lowpass 16500 --quality 0 --silence-until 2.5 --fade-ms 400` |
| Verdi 2 | `--lowpass 16500 --quality 0 --silence-until 2.84 --fade-ms 400 --silence-from 859.32 --fade-out-ms 1000` |
| Verdi 3 | `--lowpass 16500 --quality 0 --silence-until 4.96 --fade-ms 400 --silence-from 1496.8 --fade-out-ms 1000` |
| Verdi 4 | `--lowpass 16500 --quality 0 --silence-until 8.0 --fade-ms 600` |
| Verdi 5 | `--lowpass 16500 --quality 0 --silence-until 3.08 --fade-ms 400 --silence-from 165.86 --fade-out-ms 1000` |
| Verdi 6 | `--lowpass 16500 --quality 0 --silence-until 2.56 --fade-ms 400 --silence-from 328.2 --fade-out-ms 1000` |
| Verdi 7 | `--lowpass 16500 --quality 0 --silence-until 5.95 --fade-ms 350 --silence-from 428.4 --fade-out-ms 900` |
| Verdi 8 | `--lowpass 16500 --quality 0 --silence-until 1.88 --fade-ms 400 --silence-from 943.38 --fade-out-ms 1000` |
| Messiah 3 | `--hiss --silence-until 3.58 --fade-ms 400` |
| Messiah 4 | `--hiss --silence-until 2.94 --fade-ms 400 --silence-from 714.64 --fade-out-ms 1000` |
| Messiah 6 | `--hiss --silence-until 0.72 --fade-ms 400 --silence-from 1554.18 --fade-out-ms 1000` |
| Messiah 7 | `--hiss --silence-until 0.52 --fade-ms 400 --silence-from 940.26 --fade-out-ms 1000` |
| Messiah 9 | `--hiss --silence-until 1.42 --fade-ms 400 --silence-from 1456.5 --fade-out-ms 1000` |

- **Edges.** The music's start and end were found in the 150–1000 Hz band of the declicked audio (where it rises
  12 dB above, or decays to 6 dB above, the groove's level) and checked on spectrograms. Each fade-in ends before
  the first note (Mozart 2: 5 ms before an abrupt attack); each fade-out starts where the decay has reached the
  groove. Soft openings were set earlier by hand (Verdi Requiem, Offertorio, Lux aeterna), where strings can start
  under the groove noise. Where the music runs into the end of a file (Mozart 3, Verdi 1 and 4, Messiah 3) the end
  is left alone.
- **Low-pass.** The Mozart and Verdi rips carry music up to 16 kHz (Mozart: −84 dBFS per bin above 16.5 kHz in
  click-free loud frames, 47 dB below the top of the music band); above it there is only the original encoder's
  smear of each click, which `--lowpass 16500` removes. Messiah, with few clicks in the music, has none.
- **Verdi at `--quality 0`.** The Verdi files in git are first-generation MP3s. Re-encoding at quality 2 adds
  +0.4 dB at 4–8 kHz, +0.6 dB at 8–12 kHz and +1.3 dB at 12–14 kHz of coding noise in the loudest frames (measured
  on the original re-encoded without any other change; declicking alone changes those frames by 0.00 dB). At
  quality 0 the change is at most 0.13 dB (229 instead of 174 kb/s; the Verdi files grew from 116 to 150 MB).
  Mozart and Messiah stay at quality 2: their files in git were already quality-2 encodes of the same originals.
- **Checks** against the files they replace, all 19: same length, alignment lag 0, same tags and cover art,
  loudness between the edges unchanged (within 0.01 dB rms), digital silence outside the fades, and in the loudest
  10 % of frames with no click within 25 ms every band up to 16 kHz unchanged: Mozart and Messiah ≤ 0.08 dB (all
  but Mozart 2 ≤ 0.01 dB), Verdi ≤ 0.27 dB (Ch6: 0.53 dB at 12–14 kHz, 70 dB below its main band).
  High-frequency bursts (3–15 kHz, 2 ms) more than 20 dB above the surrounding 200 ms, per minute, before → after:
  Mozart 0.5–16 → 0–0.2, Verdi 1.9–28 → 0–2.4, Messiah 0.3–1.1 → 0.1–0.6. What remains are mostly 10–30 ms bursts
  (sung consonants and sibilants, cymbals; perhaps a few broad scratches, which the click model leaves alone).
- `verify.py` fails its "strong music" check on these files (Mozart 2: −2.2 dB at 8–12 kHz, −13.7 dB at
  12–15.2 kHz in the loudest frames) because the strong high-frequency bins of a loud LP frame are often clicks;
  the comparison above, restricted to frames without clicks, replaces it.
- False alarms, first pass at K = 5: 0–8 a minute on HuangAnlun/ChineseRequiem (a cappella), about 150 on
  FavoriteCarolsChinese Chapter 2 (single samples in loud passages), against 1,100–1,500 on Mozart's Chapter 2.
  The full repair (at K = 6) changed those clean files by −88 and −71 dB rms, and the largest single change in
  each was a small genuine tick.

## Design notes

- Whole-file FFTs are zero-padded to a length with no prime factor above 7. For other lengths NumPy falls back to
  a Bluestein FFT, which needs several GB of memory and is much slower.
- The output has exactly the input's sample count. It is encoded once with LAME VBR `-q:a 2`, with the input's
  tags and cover art. If encoding pushes a peak over full scale, the file is encoded again with just enough gain
  reduction (0.1–0.2 dB).
- Everything is decoded in memory through ffmpeg pipes; no WAV files are written.
- Hiss reduction can be gentler: `--reduction 12` keeps more air in soft high strings, at the price of more hiss
  in the pauses.
