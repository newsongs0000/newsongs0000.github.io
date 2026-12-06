# Remove noise from the Christmas songs (English and Chinese)

## Ask

> Run the scripts to remove noise for the Christmas songs, both English and Chinese versions

## Answer

Ran `scripts/denoise-audio` and `scripts/denoise-audio-v2` on all 23 files. **11 of the 12 English LP bands were
cleaned. Band II and all 11 Chinese songs were left unchanged**, because the scripts' own check (`verify.py`)
failed for them, and the Chinese recordings have no hiss to remove.

### A fix to the scripts first

Both script sets crashed on the LP files with `ValueError: invalid literal for int(): '48000,'`. ffprobe 8 adds an
empty CSV field when a stream has side data, as the Internet Archive MP3s (and the Verdi ones) do. The fix is
one line each, keeping only the first field: `scripts/denoise-audio-v2/common.py` (`probe_rate`) and
`scripts/denoise-audio/analyze_noise.py` (`decode`).

### What the noise is

| | English LP (`FavoriteCarols`) | Chinese (`FavoriteCarolsChinese`) |
|---|---|---|
| Whines (`whine.py`) | none | none |
| Hiss (`dehiss.py`, dBFS per bin) | −89 to −98: a steady vinyl hiss floor, like MessiahChinese's | −103 to −155: essentially none |
| Steady tones above 4 kHz (`find_tones.py`) | none | one line at 9.6 kHz, −89 dBFS, in 齐来崇拜歌 (inaudible) |

The tones `find_tones.py` lists at 1–3 kHz are sung or played held notes, not noise.

### English LP: cleaned (except band II)

- `clean.py --no-whine` on the track MP3s (default hiss reduction, 18 dB), following the README's workflow.
- `verify.py`: same sample count, lag 0, tags and cover art kept, music changed by at most 0.47 dB, for bands I and
  III–XII. Loudness changed by at most 0.1 LUFS.
- Hiss: down 2–13 dB at 12–15 kHz in the quiet passages, and up to 16 dB above 2 kHz in the lead-in grooves.
- **Band II (What Child Is This?) kept as it was.** It lost 0.7–0.8 dB of faint 12–15 kHz detail in the solo
  voice, the same at `--reduction` 18, 12 and 9, which fails the 0.5 dB limit.
- Clicks and crackle are not handled by these scripts (they remove whines and hiss only).

The Internet Archive's lossless 96 kHz/24-bit side FLACs were tried first, to avoid another MP3 generation. The
bands could be matched exactly, but the FLAC has clicks the MP3s lack, so band I came out 3.6 dB quieter, and
the resampled FLAC sits half a sample from the MP3. That route was dropped (details in the denoise-audio-v2
README).

### Chinese: unchanged

Rebuilt from the original YouTube downloads (same gain and resampling, so the files would not lose another
generation) and run through `dehiss`. It found no hiss to take, but trimmed up to 0.9 dB of bass from the soft
accompaniment, and 5 of 11 files failed `verify.py`. Replacing them would make them slightly worse for no audible
gain.

### Files

- `assets/Christmas/FavoriteCarols/Chapter1.mp3`, `Chapter3..12.mp3`: replaced with the cleaned versions
- `scripts/denoise-audio-v2/common.py`, `scripts/denoise-audio/analyze_noise.py`: the ffprobe fix
- `scripts/denoise-audio-v2/README.md`: new section "Christmas carols" with the measurements above
- `README.md`: a note on the LP audio in **Project structure**
