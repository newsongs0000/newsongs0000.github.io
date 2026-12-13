#!/usr/bin/env python3
"""Remove the clicks and crackle of an LP rip, and optionally the bare groove before and after the music.

Clicks are found and repaired per channel with an autoregressive (AR) model of the music:

- **Detection:** per block, an AR(32) model is fitted. A sample is a click when both its forward and its backward
  prediction errors exceed K robust standard deviations of the block's error (the smaller of the two marks the
  click's own samples, not the model's echo of it). Each run found is widened by 3, 6 or 12 samples, by its
  strength: MP3 coding smears a click over a few samples, and big clicks ring longer.
- **Repair:** the flagged samples, and only those, are replaced by the values that minimise the AR prediction
  error over the gap, given the clean samples around it (least-squares AR interpolation). The AR model for each
  gap is fitted from up to 1024 clean samples on each side.
- Three passes: each pass detects again on the repaired signal and re-solves every sample flagged so far.

Its first pass flags 0-8 places a minute on a clean a cappella recording (HuangAnlun/ChineseRequiem) and
1,100-1,500 on the Mozart Requiem LP (see README.md).

Optional steps, in this order, after the declicking:

- `--hiss`: the LP hiss reduction used on Handel/Messiah and Mozart/Requiem (ffmpeg `afftdn=nr=18:nf=-48:nt=w:tn=1`,
  its 25 ms delay removed; see ../denoise-audio/README.md). Use it when the file being replaced had that step.
- `--lowpass HZ`: zero-phase low-pass (cosine transition HZ-200 .. HZ+200). An LP rip whose music stops below HZ
  keeps the original encoder's high-frequency smear of each click above it; this removes that smear.
- `--silence-until S --fade-ms MS`: digital silence before S seconds, then a raised-cosine fade-in of MS ms. For the
  needle drop, lead-in groove or gap between bands before the music starts. Put the end of the fade just before
  the first attack.
- `--silence-from S --fade-out-ms MS`: a raised-cosine fade-out of MS ms ending at S seconds, then digital silence.
  For the groove after the music has decayed into it.

Usage:
  python3 scripts/denoise-audio-v2/declick.py ORIGINAL.mp3 OUT.mp3 [--tags FILE] [--k 5] [--passes 3]
      [--hiss] [--lowpass 16500] [--silence-until 2.85 --fade-ms 60] [--silence-from 300.2 --fade-out-ms 500]

The output has the input's number of samples and alignment (lyric timings stay valid), the tags and cover art of
--tags (default: the input), LAME VBR quality 2.
"""
import argparse
import subprocess
import time

import numpy as np

from common import decode, encode_mp3, fast_len, runs

P = 32                  # AR order
BLK = 4096              # AR fit and error-scale window, samples
HOP = 1024              # detection block, samples
CTX = 1024              # clean context on each side of a gap for the repair's AR fit
MAXRUN = 480            # runs longer than 10 ms at 48 kHz are left alone (not a click)
SIGFLOOR = 3e-5         # -90 dBFS: no detection in (near) digital silence
WIDEN = ((15, 3), (40, 6), (np.inf, 12))   # (peak score below, widening in samples)


def levinson(r, p):
    """AR coefficients [1, a1..ap] from autocorrelation r[0..p] (Levinson-Durbin)."""
    a = np.zeros(p + 1)
    a[0] = 1.0
    err = r[0]
    for i in range(1, p + 1):
        k = -np.dot(a[:i], r[i:0:-1]) / err
        a[:i + 1] = a[:i + 1] + k * a[i::-1]
        err *= 1.0 - k * k
        if err <= 0:
            break
    return a


def _acf(x, p):
    w = x * np.hanning(len(x))
    nfft = 1 << int(np.ceil(np.log2(2 * len(w) + 1)))
    return np.fft.irfft(np.abs(np.fft.rfft(w, nfft)) ** 2)[:p + 1]


def ar_fit(*segments, p=P):
    """AR fit from one or more segments (their autocorrelations are summed, so there is no junction)."""
    r = sum(_acf(s, p) for s in segments if len(s) > p)
    if np.isscalar(r) or r[0] <= 1e-14:
        return None
    r = r.copy()
    r[0] *= 1.0 + 1e-6
    return levinson(r, p)


def scores(x, p=P):
    """Per sample: min(|forward error|, |backward error|) / robust error scale of the surrounding block."""
    n = len(x)
    out = np.zeros(n)
    pad = (BLK - HOP) // 2
    for s in range(p, n - p, HOP):
        e = min(s + HOP, n - p)
        a = ar_fit(x[max(0, s - pad):min(n, e + pad)], p=p)
        if a is None:
            continue
        ef = np.convolve(x[s - p:e], a, 'valid')            # e_f[n] = sum_k a_k x[n-k]
        eb = np.correlate(x[s:e + p], a, 'valid')           # e_b[n] = sum_k a_k x[n+k]
        ws, we = max(p, s - pad), min(n - p, e + pad)
        sig = 1.4826 * np.median(np.abs(np.convolve(x[ws - p:we], a, 'valid'))) + SIGFLOOR
        out[s:e] = np.minimum(np.abs(ef), np.abs(eb)) / sig
    return out


def click_mask(score, k):
    core = score > k
    m = core.copy()
    for a, b in runs(core):
        w = next(w for lim, w in WIDEN if score[a:b].max() < lim)
        m[max(0, a - w):b + w] = True
    return m


def repair(x, m, p=P):
    """Least-squares AR interpolation of the samples flagged in m. Returns (y, number of gaps repaired)."""
    y = x.copy()
    n = len(y)
    rs = [(a, b) for a, b in runs(m) if a >= 3 * p and b <= n - 3 * p and b - a <= MAXRUN]
    clusters = []                                           # runs closer than 2p are solved together
    for a, b in rs:
        if clusters and a - clusters[-1][-1][1] < 2 * p:
            clusters[-1].append((a, b))
        else:
            clusters.append([(a, b)])
    for cl in clusters:
        c0, c1 = cl[0][0], cl[-1][1]
        a = ar_fit(y[max(0, c0 - CTX):c0], y[c1:c1 + CTX], p=p)
        if a is None:
            continue
        s0, s1 = c0 - p, c1 + p
        seg = y[s0:s1]                                      # a view: assigning to it repairs y
        L = s1 - s0
        A = np.zeros((L - p, L))
        rows = np.arange(L - p)
        for j in range(p + 1):
            A[rows, rows + p - j] = a[j]
        unk = np.zeros(L, bool)
        for ra, rb in cl:
            unk[ra - s0:rb - s0] = True
        xu, *_ = np.linalg.lstsq(A[:, unk], -A[:, ~unk] @ seg[~unk], rcond=None)
        seg[unk] = xu
    return y, len(clusters)


def declick(x, k=5.0, passes=3, log=print):
    """x: (n, channels) float. Returns the repaired float64 array."""
    y = x.astype(np.float64)
    for c in range(y.shape[1]):
        flagged = np.zeros(len(y), bool)
        cur = y[:, c].copy()
        for _ in range(passes):
            flagged |= click_mask(scores(cur), k)
            cur, gaps = repair(cur, flagged)                # re-solve every flagged sample; the AR fits now see
                                                            # the previous pass's repairs, not the clicks
        y[:, c] = cur
        log(f'   channel {c}: {gaps} gaps, {flagged.sum()} samples ({100 * flagged.mean():.2f} %) repaired')
    return y


def lp_hiss(x, sr):
    """The LP hiss step of ../denoise-audio/README.md, with its 25 ms delay removed and the tail flushed."""
    n, lat = len(x), round(0.025 * sr)
    cmd = ['ffmpeg', '-nostdin', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', '-',
           '-af', f'apad=pad_len={lat},afftdn=nr=18:nf=-48:nt=w:tn=1,atrim=start_sample={lat}:end_sample={n + lat}',
           '-f', 'f32le', '-']
    raw = subprocess.run(cmd, input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    y = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)
    assert len(y) == n, (len(y), n)
    return y


def lowpass(x, sr, hz, width=200.0):
    """Zero-phase low-pass in the frequency domain: 1 below hz-width, raised-cosine to 0 at hz+width."""
    n = len(x)
    m = fast_len(n + 4096)
    f = np.fft.rfftfreq(m, 1 / sr)
    g = np.clip((hz + width - f) / (2 * width), 0, 1)
    g = 0.5 - 0.5 * np.cos(np.pi * g)
    return np.stack([np.fft.irfft(np.fft.rfft(x[:, c], m) * g, m)[:n] for c in range(x.shape[1])], 1)


def silence_edges(x, sr, until=None, fade_ms=60.0, since=None, fade_out_ms=500.0):
    """Silence before `until` (then fade in over fade_ms) and after `since` (fading out over the fade_out_ms
    before it)."""
    g = np.ones(len(x))
    if until is not None:
        a = int(round(until * sr))
        b = a + int(round(fade_ms * sr / 1000))
        g[:a] = 0
        g[a:b] = 0.5 - 0.5 * np.cos(np.pi * np.arange(b - a) / (b - a))
    if since is not None:
        b = min(len(x), int(round(since * sr)))
        a = b - int(round(fade_out_ms * sr / 1000))
        g[b:] = 0
        g[a:b] *= 0.5 + 0.5 * np.cos(np.pi * np.arange(b - a) / (b - a))
    return x * g[:, None]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('src')
    ap.add_argument('dst')
    ap.add_argument('--tags', help='file whose tags and cover art the output gets (default: src)')
    ap.add_argument('--k', type=float, default=5.0, help='detection threshold, robust sigmas (default 5)')
    ap.add_argument('--passes', type=int, default=3)
    ap.add_argument('--hiss', action='store_true', help='also apply the LP hiss step (afftdn)')
    ap.add_argument('--lowpass', type=float, metavar='HZ')
    ap.add_argument('--silence-until', type=float, metavar='S')
    ap.add_argument('--fade-ms', type=float, default=60.0)
    ap.add_argument('--silence-from', type=float, metavar='S')
    ap.add_argument('--fade-out-ms', type=float, default=500.0)
    ap.add_argument('--quality', type=int, default=2)
    a = ap.parse_args()

    t0 = time.time()
    x, sr = decode(a.src)
    print(f'== {a.src}  ({len(x) / sr:.0f} s, {sr} Hz)')
    y = declick(x, a.k, a.passes)
    if a.hiss:
        y = lp_hiss(y, sr)
    if a.lowpass:
        y = lowpass(y, sr, a.lowpass)
    if a.silence_until is not None or a.silence_from is not None:
        y = silence_edges(y, sr, a.silence_until, a.fade_ms, a.silence_from, a.fade_out_ms)
    gain = encode_mp3(y.astype(np.float32), sr, a.tags or a.src, a.dst, a.quality)
    print(f'   wrote {a.dst}' + (f' (gain {gain:+.2f} dB)' if gain else '') + f'  [{time.time() - t0:.0f} s]')


if __name__ == '__main__':
    main()
