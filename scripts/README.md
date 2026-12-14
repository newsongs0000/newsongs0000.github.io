# Scripts

Helper scripts for maintaining the assets. Run everything from the repository root.

- `make-work-txt.js` and `make-work-pdf.js` need [Node.js](https://nodejs.org/) only (no `npm install`);
  `make-work-pdf.js` also needs Google Chrome or Microsoft Edge.
- The [timing-from-audio](#timing-from-audio) scripts, which time lyrics from a recording, need Python 3 with
  OpenAI Whisper, and ffmpeg.
- The [denoise-audio](denoise-audio/README.md) scripts, which find and remove high-frequency noise from MP3 files,
  need Python 3 with NumPy, and ffmpeg.
- [bible](#bible), which generates `assets/Bible` (the text of the Bible) from the USFM files of eBible.org and the
  Open English Bible, needs Python 3 only.
- [level-loudness](#level-loudness), which brings a work's movements to −18 LUFS and fades the ones that start or end
  in mid-sound, needs Python 3 and ffmpeg (with libmp3lame) only.
- The [denoise-audio-v2](denoise-audio-v2/README.md) scripts, which remove the wobbling whines and the hiss from
  `assets/Handel/MessiahChinese` (replacing the notch filters of denoise-audio for those files), and the clicks
  of LP rips (`declick.py`), need Python 3 with NumPy, and ffmpeg.

| Script | Output (next to each `work.js`) |
| --- | --- |
| [make-work-txt.js](make-work-txt.js) | `work.txt`: plain text, each lyric line followed by its translation |
| [make-work-pdf.js](make-work-pdf.js) | `work.pdf`: original language on the left, translation on the right |

Both read the same input (a work's `work.js` and the `*.timing.js` of its movements, loaded by
[lib/load-work.js](lib/load-work.js)), and both overwrite an existing output file. Rerun them after editing
`work.js` or any `*.timing.js`. The times in the timing files are ignored.

Without arguments a script processes every directory under `assets/` that contains a `work.js`; or pass one or
more work directories:

```sh
node scripts/make-work-txt.js
node scripts/make-work-txt.js assets/Handel/Messiah
node scripts/make-work-pdf.js assets/Handel/Messiah
node scripts/make-work-pdf.js assets/Mozart/Requiem assets/HuangAnlun/ChineseRequiem
```

## make-work-txt.js

Generates a plain-text version of a work. It combines the titles and movement headers from `work.js` with the
lyrics (and translations) from every movement's `*.timing.js` (named after the movement's `audio`:
`Chapter1.mp3` → `Chapter1.timing.js`). Only `lines[].text` and the optional `lines[].translation` are used.

### Output layout

Blocks are separated by a blank line:

```text
Messiah                                  <- title
弥赛亚                                    <- translated title

I Overture                               <- movement header: number + title,
Orchestra                                   voicing, then the same two lines
I 序曲                                      in the translation language
管弦乐

Sinfony (Overture) · Grave               <- one block per lyric line:
序曲 · 庄板                                 text, then its translation

Allegro moderato
中庸的快板
```

- The main language comes first, as in `work.js` (`language` / `translationLanguage`): English for Messiah and
  Mozart's Requiem, Chinese for the Chinese Requiem.
- Lines without a translation (Chinese Requiem chapters 2–8) appear as a block of their own.
- Line breaks inside a lyric are kept; leading and trailing spaces are trimmed.
- A movement's `subtitle` and `description` are not included.

### Notes

The output is called `work.txt`, not `lyrics.txt`, because `assets/HuangAnlun/ChineseRequiem/Lyrics.txt` is the source
lyrics and the two names collide on case-insensitive file systems (macOS, Windows).

## make-work-pdf.js

Generates `work.pdf`, an A4 PDF with two columns: the original language on the left (`language` in `work.js`) and
the translation on the right (`translationLanguage`, in blue). Each lyric line is one row, so a line and its
translation sit side by side; rows are never split across pages. The work title and every movement header
(number, title, voicing) are laid out the same way, and pages are numbered.

The PDF is rendered by headless Chrome from a temporary HTML page, so the CJK text uses the fonts of the machine
running the script. The browser is found automatically on macOS, Linux and Windows (Chrome, Edge or Chromium);
otherwise point to it:

```sh
CHROME="/path/to/chrome" node scripts/make-work-pdf.js
```

- Lines without a translation (Chinese Requiem chapters 2–8) leave the right column empty.
- A movement's `subtitle` and `description` are not included.
- A PDF is about 1 MB because the CJK font is embedded.

## timing-from-audio

Scripts in [timing-from-audio/](timing-from-audio/) that draft the times of a movement's lyric lines from its
recording, so that you review a draft instead of recording every line with **● Rec**. They were used to rebuild
`assets/Handel/Messiah/Chapter2…9.timing.js`. Whisper hears sung English well enough in recitatives and airs
(times within about ±1 s); in polyphonic choruses the draft needs more checking.

| Script | Does |
| --- | --- |
| [transcribe.py](timing-from-audio/transcribe.py) | Transcribes each number of a movement with Whisper, with word timestamps |
| [show_words.py](timing-from-audio/show_words.py) | Prints the transcripts word by word, with times and confidence |
| [propose.py](timing-from-audio/propose.py) | Drafts the movement's timed lines from the transcripts, as a TSV to review |
| [probe.py](timing-from-audio/probe.py) | Transcribes short clips, to check doubtful times |
| [loudness.py](timing-from-audio/loudness.py) | Prints the loudness second by second, for passages Whisper cannot hear |
| [timing_to_tsv.py](timing-from-audio/timing_to_tsv.py) | Prints a `*.timing.js` as a TSV |
| [tsv_to_timing.py](timing-from-audio/tsv_to_timing.py) | Writes a reviewed TSV into a `*.timing.js` |

[common.py](timing-from-audio/common.py) and [whisper_model.py](timing-from-audio/whisper_model.py) are shared
code. Each script prints its usage with `-h` (or with no arguments, for the TSV converters).

### Requirements

- [ffmpeg](https://ffmpeg.org/) (`brew install ffmpeg`).
- Python 3 with [OpenAI Whisper](https://github.com/openai/whisper): `brew install openai-whisper` or
  `pip install openai-whisper`. Run the scripts with the Python that has it; with Homebrew's formula that is
  `$(brew --prefix)/opt/python@3.13/bin/python3.13`, which may not be the `python3` on your `PATH`. The examples
  below write `python3`.
- A model is downloaded on first use to `~/.cache/whisper`: `medium` (default, 1.5 GB) or `large-v3` (3 GB).
- On an Apple Silicon Mac the GPU (MPS) is used, with workarounds described in `whisper_model.py`. On an M4 Pro,
  `medium` transcribes about 12× faster than real time, so Messiah Chapters 2–9 (2.3 hours) take about 12 minutes.
  `large-v3` is much slower and is best kept for short clips.

### TSV format

`propose.py`, `timing_to_tsv.py` and `tsv_to_timing.py` share one format, one lyric line per row:

```text
time<TAB>text<TAB>translation<TAB>#evidence
```

- `time` is in seconds, or `null` for an untimed line. The translation may be empty.
- `tsv_to_timing.py` ignores everything after the translation, empty lines and lines starting with `#`, and stops
  if a time is earlier than the one before it.

### Workflow

The example is one movement, `assets/Handel/Messiah/Chapter5`.

1. **Number boundaries.** The `*.timing.js` file must already have the movement's lyric lines, and a timed heading
   line (starting with `No.` or `Nos.`) at the start of each number. Each number is transcribed separately, with
   its own lines as the prompt. A movement without headings is transcribed as one piece, which works less well. To
   find the boundaries, look for silences:

   ```sh
   ffmpeg -i assets/Handel/Messiah/Chapter5.mp3 -af silencedetect=noise=-38dB:d=0.8 -f null - 2>&1 | grep silence_end
   ```

2. **Transcribe.** Transcripts are saved as JSON, by default in `onepagemp3-asr/<Artist>-<Work>/` under the
   system temp directory (`--asr DIR` to change). Numbers already transcribed are skipped. Leave out the movement
   names to transcribe every movement of the work.

   ```sh
   python3 scripts/timing-from-audio/transcribe.py assets/Handel/Messiah Chapter5
   ```

3. **Draft.** For each number, every transcribed word is assigned to a lyric line, allowing the text to go back
   to earlier lines (repeats, da capo). Each run of words on one line becomes a row.

   ```sh
   python3 scripts/timing-from-audio/propose.py assets/Handel/Messiah Chapter5 > Chapter5.tsv
   ```

4. **Review the TSV.** Go through it number by number with the transcript beside it:

   ```sh
   python3 scripts/timing-from-audio/show_words.py assets/Handel/Messiah Chapter5      # all numbers
   python3 scripts/timing-from-audio/show_words.py assets/Handel/Messiah Chapter5 1    # the second number only
   ```

   - **Split repeats.** A line sung several times in a row is drafted as one row. Add a row for each repeat you
     want shown, at the time of its first word.
   - **Distrust these times:** words marked `?` (low confidence); words in `LOOP` segments, where Whisper repeats
     itself (common in melismas); and the first word of a segment that starts exactly where the previous one ended.
   - **Watch for invented words.** Because the lyrics are the prompt, Whisper sometimes "hears" them in
     instrumental passages. Check against the form of the music, e.g. that a ritornello or a da capo falls where
     it should.
   - **Check doubtful spots with short clips,** with and without a prompt. A clip gives tighter times than a whole
     number. Use `--model large-v3` for a passage `medium` cannot hear (Messiah No. 25):

     ```sh
     python3 scripts/timing-from-audio/probe.py assets/Handel/Messiah/Chapter5.mp3 "440-480:He gave His back to the smiters" "520-560"
     ```

   - **Use loudness where Whisper hears nothing,** e.g. soft a cappella passages between loud orchestral ones
     (Messiah No. 44). A drop to about -55 dB or lower marks a rest:

     ```sh
     python3 scripts/timing-from-audio/loudness.py assets/Handel/Messiah/Chapter8.mp3 376 503
     ```

   - **Add missing text.** For words that are sung but missing from the lyric lines, add rows with a translation.
     The draft takes translations from the existing lines.

5. **Write and check.** Write the TSV into the timing file, check it in the app (Auto mode; clicking a line jumps
   to its time), fine-tune single lines with **● Rec**, then regenerate `work.txt` and `work.pdf`:

   ```sh
   python3 scripts/timing-from-audio/tsv_to_timing.py assets/Handel/Messiah/Chapter5.timing.js Chapter5.tsv
   node scripts/make-work-txt.js assets/Handel/Messiah
   node scripts/make-work-pdf.js assets/Handel/Messiah
   ```

To edit an existing timing file the same way, start from `timing_to_tsv.py` instead of `propose.py`:

```sh
python3 scripts/timing-from-audio/timing_to_tsv.py assets/Handel/Messiah/Chapter5.timing.js > Chapter5.tsv
```

## level-loudness

[level-loudness/level.py](level-loudness/level.py) brings movements to the same loudness, −18 LUFS, so no movement is
much louder or softer than the one before it, and smooths the change from one movement to the next.

```sh
python3 scripts/level-loudness/level.py                                   # report on every file under assets/
python3 scripts/level-loudness/level.py assets/Verdi/Requiem              # report on one work
python3 scripts/level-loudness/level.py --apply assets/Verdi/Requiem      # level the files that need it, in place
```

It measures each MP3 and MP4 (folders under `local/` are skipped) and levels a file when:

- its loudness is more than 1.5 LU off **−18 LUFS** (the integrated loudness of EBU R 128), or
- it starts or ends in mid-sound: once at −18 LUFS, its first or last 0.1 s would be louder than −40 dBFS (a band cut
  out of a continuous recording, a clip that starts mid-scene).

Leveling a file:

- **Gain.** One fixed gain to −18 LUFS, so the dynamics inside the movement stay as they were. A limiter at
  −1.5 dBFS (sample peak) holds the few peaks that the gain pushes over full scale. In a trial on a quiet, very
  dynamic work (the Chinese Requiem, not kept) it acted on about 1% of the time (accents and climaxes), mostly by
  less than 3 dB. Its delay is compensated, so the lyrics' timing doesn't move.
- **Fades.** A 0.3 s fade in if the file starts in mid-sound, a 1.5 s fade out if it ends in mid-sound.
- **Encoding.** MP3: LAME at the original's average bitrate (ABR), so the file keeps its size, with its cover
  picture and tags. MP4: the audio as AAC at its bitrate; the video is copied as it is. The duration doesn't change.
- **Tag.** The file gets the tag `level_loudness` (`-18.0 LUFS`), and later runs leave it alone, since leveling it
  again would only lose quality. To redo a file, start from its original (e.g. `git show <commit>:<path>`). Any value
  of the tag keeps a file as it is: every MP3 and MP4 in `assets/Sleeping/OtoNoHi` and `Watari` is
  tagged `original, not leveled`, since they are meant to be at their original level.

Applied in December 2026 to Sleeping only: the 12 videos of 音の日, whose sound was re-encoded from the downloads by
the same rules (from −23 to −18 LUFS). Later Sleeping's published works were put back to their original level, and
the leveled ("smooth") versions moved to `assets/Sleeping/local/*Smooth`, on this computer only. The other works are as they were, from −26 to −16 LUFS; run the script without
`--apply` to see each file.

## bible

[bible/make-bible.py](bible/make-bible.py) generates `assets/Bible`: for each of the 66 books a folder
(`01-Genesis` … `66-Revelation`) with its `work.js` (one text-only movement per chapter, see **Text only** in the main
README) and one `ChapterN.timing.js` per chapter. Each verse is one untimed line: the Chinese Union Version (和合本,
simplified) as `text`, and the English versions as its translations, in this order: the World English Bible Updated
(WEB) as `translation` (the default), the Open English Bible (OEB) as `translation2` in the 44 books it has, and the
King James Version (KJV) as the last (`translation3`, or `translation2` in the other 22 books). Each has the verse
number in front. Each book's `work.js` names them in that order, `translationVersions: ["WEB", "OEB", "KJV"]` or
`["WEB", "KJV"]`, for the app's **Bible English ver** buttons (see **Translation versions** in the main README). It
overwrites those files; `assets/Bible/artist.js` (the list of books) is kept by hand, and the script prints its
`workFiles`.

The sources are eBible.org's USFM files of the CUV, the WEB Updated (American English, "LORD" for God's name; it
also has the Apocrypha, which are not used) and the KJV, all marked public domain there, and the Open English Bible's
own USFM release (CC0 public domain; US spelling; release 2025.6 has the New Testament, Genesis, Joshua, Ruth,
Esther, Psalms and Hosea–Malachi; see openenglishbible.org for a newer one):

```sh
mkdir -p ~/bible-src/cuv ~/bible-src/kjv ~/bible-src/oeb ~/bible-src/web
curl -L -o ~/bible-src/cuv.zip https://ebible.org/Scriptures/cmn-cu89s_usfm.zip   # 新标点和合本, simplified
curl -L -o ~/bible-src/kjv.zip https://ebible.org/Scriptures/eng-kjv2006_usfm.zip # King James Version
curl -L -o ~/bible-src/oeb.zip https://openenglishbible.org/oeb/2025.6/OEB-2025.6-US.usfm.zip  # Open English Bible
curl -L -o ~/bible-src/web.zip https://ebible.org/Scriptures/engwebu_usfm.zip     # World English Bible Updated
unzip -q ~/bible-src/cuv.zip -d ~/bible-src/cuv && unzip -q ~/bible-src/kjv.zip -d ~/bible-src/kjv
unzip -q ~/bible-src/oeb.zip -d ~/bible-src/oeb && unzip -q ~/bible-src/web.zip -d ~/bible-src/web
python3 scripts/bible/make-bible.py ~/bible-src/cuv ~/bible-src/kjv ~/bible-src/oeb/usfm ~/bible-src/web
```

The OEB's files are found by their `\id` line (they are named `43-John.usfm`); a book it does not have yet has no
OEB in its `translationVersions`, so the info pane says "OEB ↗ (not in this book);" there.

What it keeps and leaves out of the USFM:

- Kept as plain text: the words added by the translators (`\add`, italics in the KJV), names (`\pn`), LORD (`\nd`),
  Selah / （细拉）, the OEB's emphasis (`\em`), the WEB's book names (`\bk`), and the ideographic space the CUV
  prints before 神. The OEB writes
  `\nd Lord\nd*` (printed in small capitals): it becomes LORD (and `\nd God\nd*` GOD), as in the KJV's text.
- A psalm's title (`\d`) is a line of its own, before verse 1. The five books of the Psalms (诗篇卷一 …) become the
  subtitles of Psalms 1, 42, 73, 90 and 107. The speakers in the Song of Songs (`\sp`) go in front of the words they
  speak: the CUV's 〔新娘〕 as they are, the WEB's in brackets, [Beloved] (the KJV and OEB have none).
- Left out: footnotes, parallel passages (`\r`), the KJV's ¶ marks, its section headings (`\s1`: the Hebrew letters
  of Psalm 119 and the notes after the epistles), the CUV's oracle headings in Amos (`\s2`), and the OEB's section
  headings (`\s`), remarks (`\rem`) and books of the Psalms (`\ms`). Text the OEB goes on with after a section
  heading belongs to the verse before it (e.g. Luke 23:56), except its shorter ending of Mark ("Another appendix",
  after 16:20), which neither the KJV nor the CUV has: it is left out, with a `note:`. Also left out: the WEB's
  cross references (`\x`), its chapter label (`\cl Psalm`), and the Hebrew letters of Psalm 119 (ALEPH, BETH …),
  which it marks as titles (`\d`), as the KJV's section headings.
- A verse the OEB leaves out of its text and gives only in a footnote (e.g. Matthew 17:21) is shown as that footnote,
  in parentheses: "21 (Some later manuscripts add: But this kind does not go out except by prayer and fasting.)". So
  are the WEB's two such verses, Acts 8:37 and 15:34 ("37 (TR adds Philip said, …)").
- Verses are matched by number. Where the CUV joins verses (`\v 13-14`) the line holds both KJV verses, each with its
  number. A KJV verse the CUV leaves out gets a line of its own, with the CUV's footnote text for it as
  （有古卷加：…） where there is one (11 verses, e.g. Matthew 18:11; John 7:53 has none, as the CUV joins it to 8:1).
  3 John 1:15 and Revelation 12:18 are only in the CUV. The script prints each of these as a `note:`. The OEB
  (NRSV verse numbers) and the WEB are matched the same way, to the CUV's lines; in release 2025.6 every verse of the
  OEB's 44 books has a line and every line a verse. The WEB numbers verses as the KJV does (3 John 1:15 and
  Revelation 12:18 are not in it either), except Romans: it has the closing doxology at 14:24-26, which the script
  moves to 16:25-27, where the CUV and the KJV have it (its 16:25 is only a footnote saying so).

Checked on 2026-12-12: every verse matches eBible.org's plain-text (VPL) editions of both translations, apart from the
psalm titles and speakers above. Checked on 2026-12-13, when the OEB was added: the CUV and KJV text of every line is
unchanged. The OEB became the default (`translation`, the KJV moving to `translation2`) the same day, then the WEB
was added as the default: the CUV, OEB and KJV text of every line stayed the same, and the WEB's matches eBible.org's
plain-text edition of it (`engwebu_vpl.zip`) in every verse, apart from the psalm titles (a line of their own), the
speakers, and Romans 16:25-27.
