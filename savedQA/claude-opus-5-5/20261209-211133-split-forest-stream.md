# Split Forest Stream into 4 movements

## Ask

> split assets/Sleeping/ForestStream/Chapter1.mp3 into 4 movements

## Answer

Split the 2:10:27 recording into four movements of 31–34 min, each cut at a quiet moment near a quarter point.

**How**

- The old Chapter1.mp3 was already leveled (+9.7 dB, limiter, fades), so cutting it and fading the cuts would have
  meant a second lossy encode. I downloaded the YouTube Opus audio again (format 251) and encoded each part from it.
- Cut points: within ±90 s of each quarter, the spot with the lowest peak level above 1.5 kHz (birdsong) over the
  2.5 s before the cut and the 1.5 s after it, so the fade-out/fade-in doesn't fall on a bird call.
  They are 0 | 1887.42 | 3868.05 | 5898.27 | 7826.89 s.
- Each part was encoded by the rules of `scripts/level-loudness`: −27.4 LUFS + 9.7 dB → −18.0 LUFS, alimiter at
  −1.5 dBFS (latency=1), 0.3 s fade in, 1.5 s fade out, LAME 128 kb/s ABR, tagged `level_loudness`.
- Trimming the Opus stream by timestamps (`atrim=start=`) left parts 2–4 7 ms off. Decoding 0–7826.89 s to FLAC
  once and cutting by sample count (`start_sample`/`end_sample`) fixed it.

**Checks**

- Cross-correlation against the old single file: 0.00 ms offset and ±0.01 dB level for all four parts.
- No clipping (highest peak 0.94); every start and end fades to −37 dBFS or lower.
- The durations add up to 7826.89 s.
- In Chrome, Sleeping › Peaceful Birdsong lists I–IV, and II plays Chapter2.mp3 (1980.63 s). The one console error
  is the optional Chapter2.timing.js probe (no lyrics).

| Movement | File | Range | Length | Size |
|---|---|---|---|---|
| I | Chapter1.mp3 | 0:00–31:27 | 31:27 | 28.8 MB |
| II | Chapter2.mp3 | 31:27–1:04:28 | 33:01 | 30.2 MB |
| III | Chapter3.mp3 | 1:04:28–1:38:18 | 33:50 | 31.0 MB |
| IV | Chapter4.mp3 | 1:38:18–2:10:27 | 32:09 | 29.4 MB |

**work.js:** four movements (ch1–ch4, I–IV), titled "River with Birdsong, <range>" / "溪水与鸟鸣，<range>". The
encoding comment and both descriptions now mention the four parts and the fades on each one. The work keeps its
thumbnail (Chapter1.jpg), since the video is a single fixed shot.

**Flagged:** ForestStream is no longer under the git-ignored `local/` folder. It was committed in fb7d383 (not yet
pushed). The channel forbids re-uploading, and work.js still says "On this computer only … (local/) is git-ignored".
Nothing has been committed.

## Ask

> Change titleTranstaltion "溪水与鸟鸣" to "溪边鸟鸣"

## Answer

The four movements' `titleTranslation` now read "溪边鸟鸣，<range>" (e.g. "溪边鸟鸣，0:00–31:27"). The work's own
`titleTranslation` ("鸟鸣与溪水声") was left as it was.

## Ask

> Add song "It's the most wonderful time of the year" to Christmas

## Answer

The song (Edward Pola and George Wyle, 1963) is under copyright, words and music, so it can't go on the public site,
and the full lyrics can't be added. I asked how to add it; you chose **local only, the Andy Williams original**.

**Download:** YouTube asked for a bot check ("Sign in to confirm you're not a bot"). You chose to use your Chrome
sign-in (`--cookies-from-browser chrome`, with a Keychain prompt). The installed yt-dlp (2026.08.19) was too old for
YouTube's signature challenge, so I ran the latest one (2026.12.06) in a temporary uv environment. Your installed copy is
unchanged. Source: "Andy Williams - It's the Most Wonderful Time of the Year (Official Audio)", the Andy Williams
channel, 2016-08-26, https://www.youtube.com/watch?v=AN_R4pR1hck (Opus 251, 2:33.5).

**Files** (`assets/Christmas/local/MostWonderfulTime/`, git-ignored):

- `Chapter1.mp3`: the whole track, −12.4 LUFS → −18.2 LUFS (−5.6 dB, the level-loudness rules; it starts and ends in
  silence, so no fades), LAME 192 kb/s, 3.5 MB, tagged `level_loudness`.
- `Chapter1.jpg`: the upload's 1280×720 YouTube picture.
- `work.js`: one movement, no lyrics. The description gives the writers, the album (The Andy Williams Christmas Album,
  Columbia, 1963, arranged by Johnny Mandel, produced and conducted by Robert Mersey, checked on Wikipedia) and why
  the song is local only, in English and Chinese.

**Also changed:** `assets/Christmas/artist.js` lists `"local/MostWonderfulTime/work.js"`. GitHub Pages skips it (an
expected 404). README.md has a `local/` entry under Christmas.

**Checked:** in Chrome the work appears under Christmas and plays (153.5 s). The picture and the info show. The one
console error is the optional Chapter1.timing.js probe. Nothing is committed.
