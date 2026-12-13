# Declick the other LP recordings (Mozart, Verdi, Messiah)

## Ask

(After the Mozart Requiem Chapter 2 fix, asked whether to run the same script on the other five movements, and
probably the Messiah and Verdi LP recordings too.)

yes

## Opus 5.5

I've processed 17 more files with the click remover and checked each one against the file it replaces.
Nothing is committed.

**What I changed:**

- **Mozart Requiem, Chapters 1 and 3–6.** About 300–800 clicks a minute, like Chapter 2. Same treatment as
  Chapter 2: clicks repaired, the same hiss step as before, the click haze above 16.5 kHz cut. The bare groove
  before and after the music is silenced with short fades.
- **Verdi Requiem, all 8.** About 100–600 clicks a minute. Same treatment, but without a hiss step, because these
  files never had one. I encoded them at higher quality (LAME quality 0) because they were first-generation MP3s.
  At the usual quality 2, re-encoding alone added up to 1.3 dB of coding noise at 4–14 kHz. At quality 0 it adds
  at most 0.13 dB, but the Verdi files grow from 116 to 150 MB.
- **Messiah, Chapters 3, 4, 6, 7 and 9 only.** Messiah's music is clean, but these five bands start in
  crackling lead-in groove: Ch3 and Ch7 have nearly 200 clicks in their first second or so. Ch3 also ends with
  three loud pops. Chapters 1, 2, 5 and 8 are unchanged.

**Where the music starts and ends:** I found these points automatically, then checked every one on a
spectrogram. I set the soft Verdi openings (Requiem, Offertorio, Lux aeterna) earlier by hand, so that strings
starting under the noise aren't cut. Where the music plays into the end of a file (Mozart 3, Verdi 1 and 4,
Messiah 3), I left the end alone.

**Checks, all 17 files:**

- Same length and alignment, so the lyric timings are still right.
- Same tags and cover art.
- Loudness is unchanged.
- Loud passages without clicks are unchanged: Mozart and Messiah within 0.01 dB, Verdi within 0.27 dB (one
  movement 0.53 dB in a band 70 dB below its main sound).
- Clicks standing out by 20 dB or more fell from up to 16 a minute to at most 0.2 in Mozart, and from up to 28 a
  minute to at most 2.4 in Verdi. What remains is mostly sung consonants and cymbals.

I can't listen, so please spot-check, especially the soft starts of Verdi's Requiem (Ch1), Offertorio (Ch4) and
Lux aeterna (Ch7).

**Size:** the site's files are now 885 MB, under GitHub Pages' 1 GB limit. Committing will add about 367 MB of MP3
history to the repo, taking `.git` from 798 MB to about 1.16 GB. Stripping the old versions as on Dec 12 needs
another force push. If you'd rather save the 35 MB, I can re-encode Verdi at quality 2.

Also: `assets/Mozart/Requiem/work.js` shows a change I didn't make (a Bilibili video link added at 15:09). I left
it alone.

Per-file settings and results are in `scripts/denoise-audio-v2/README.md`. `declick.py` now also has
`--silence-from` / `--fade-out-ms` for the end of a file.
