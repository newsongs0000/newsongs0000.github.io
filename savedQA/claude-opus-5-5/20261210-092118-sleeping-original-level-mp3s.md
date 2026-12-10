# Sleeping: original-level copies of ForestStream and 音の日 VII

## Ask

> if the MP3 files under assets/Sleeping/ForestStream and assets/Sleeping/OtoNoHi are not same as downloaded,
> restore to the same as downloaded

(interrupted, then changed to:)

> if the MP3 files under assets/Sleeping/ForestStream and assets/Sleeping/OtoNoHi are not same as downloaded,
> create another folder to hold the original version

## Answer

None of the five MP3s are the same as the downloads. The downloads were YouTube Opus audio (.webm, 3 h 28 min and
3 h 13 min). The MP3s were cut from them, brought to −18 LUFS with a fixed gain (ForestStream +9.7 dB, VII −2.9 dB),
peak-limited at −1.5 dBFS, faded, and encoded with LAME. All five are tagged `level_loudness=-18.0 LUFS`.

Asked what "original version" should mean, the user chose **unprocessed MP3s**, like WatariOriginal: the same
cuts, with no gain, limiter or fade. I did not archive the exact .webm downloads.

Created from the original downloads, which were still in an earlier session's scratchpad:

| Folder | Files | Loudness | Size | Git |
|---|---|---|---|---|
| `assets/Sleeping/OtoNoHiOriginal/` | `Chapter7.mp3` (VII, 0:00–14:50.06), `work.js` | −15.4 LUFS, peak −2.2 dBFS | 14 MB | publishable |
| `assets/Sleeping/local/ForestStreamOriginal/` | `Chapter1..4.mp3` (same 4 cuts), `work.js` | −27.7 LUFS, peaks −8 to −9 dBFS | 120 MB | git-ignored |

- ForestStreamOriginal is under `local/` for two reasons. The tracked tree is already about 946 MB of GitHub Pages'
  1 GB limit. The channel also forbids re-uploading.
- Every new file lines up with its leveled counterpart at 0.00 ms (cross-correlation). The gain difference is exactly
  +9.7 dB and −2.9 dB, and the durations are identical.
- The files are tagged `level_loudness=original, not leveled`, so `scripts/level-loudness` leaves them alone (checked
  with a dry run).
- `artist.js` lists both works. In the app they sort right after their leveled versions ("… (original level)"), and
  their audio loads (checked in the browser).
- Updated `README.md` (Sleeping folder listing, which also had no ForestStream entry) and `scripts/README.md`.
- Not committed.

Found along the way: `assets/Sleeping/ForestStream/Chapter1.jpg` is missing. ForestStream's `work.js` and the new
ForestStreamOriginal both use it as their thumbnail. It was never in git and was probably lost when the folder moved
out of `local/`. Its source frame (30:00) may still be in an earlier session's scratchpad (`yt3/frames/f1800.png`).

---

## Ask

> Swap the names of orignal and non original under Sleeping: rename all non original directories to have suffix
> smooth, put them in local

Asked two follow-up questions:

- For 音の日 I–VI (leveled videos): **use pre-leveling videos**, so every published Sleeping file is at original level.
- **Swap titles and ids too.** Originals get the plain titles and ids. Leveled ones get "（平滑）/(smooth)" and
  `-smooth`.

## Answer

| Published (original level) | On this computer only (git-ignored, leveled) |
|---|---|
| `Sleeping/OtoNoHi/`: 音の日, `oto-no-hi` | `Sleeping/local/OtoNoHiSmooth/`: 音の日（平滑）, `oto-no-hi-smooth` |
| `Sleeping/Watari/`: 波打ち際の…水の音, `watari` | `Sleeping/local/WatariSmooth/`: …（平滑）, `watari-smooth` |
| `Sleeping/ForestStream/`: Peaceful Birdsong and River Sound, `forest-stream` | `Sleeping/local/ForestStreamSmooth/`: … (smooth), `forest-stream-smooth` |

- `OtoNoHiOriginal/` and `WatariOriginal/` (git) and `local/ForestStreamOriginal/` are gone. Their files are now the
  published ones.
- **音の日 I–VI:** the 480p versions first committed to git (2692356) turned out **not** to be original level. Their
  sound was already at −23 LUFS and limited. So each original-level video is the current 480p video stream, copied,
  plus the **audio stream of the X download, copied byte for byte**. Their loudness: I −15.3, II −35.2, III −24.9,
  IV −26.0, V −28.9, VI −37.4 LUFS. Each lines up with the leveled one at 0.00 ms.
- The pictures (`*.jpg`) stay in the published folders. The smooth works point to them (`../../OtoNoHi/ChapterN.jpg`
  and so on).
- MP3 title tags were swapped the same way. This was lossless; an md5 check of the audio frames confirms it.
- `artist.js` lists the three originals, then `local/*Smooth/work.js`. The app sorts each smooth version right after
  its original. In the browser all media loaded.
- Updated `README.md` (Sleeping listing) and `scripts/README.md`. `level.py`'s dry run levels 0 of 12 files. Not
  committed.
- Backups of all the old Sleeping `work.js` files are in this session's scratchpad (`backup/Sleeping/`).
- `ForestStream/Chapter1.jpg` is still missing, for both ForestStream works.

---

## Ask

> restore the ForestStream/Chapter1.jpg

## Answer

- Restored `assets/Sleeping/ForestStream/Chapter1.jpg` (1280×720, 185 KB): the river at Kamikōchi with the mountains
  behind.
- It is the first frame of a 2 s clip of the video at 30:00, kept in an earlier session's scratchpad
  (`yt3/frames/sec1800.mp4`), which matches the work.js comment ("a 1280×720 frame of the video at 30:00"). The PNG
  saved there was only 640×360.
- Both ForestStream works use it: the published one and `local/ForestStreamSmooth`, which points to
  `../../ForestStream/Chapter1.jpg`. The "missing" notes in both work.js files and in README.md are removed.
- Not committed.
