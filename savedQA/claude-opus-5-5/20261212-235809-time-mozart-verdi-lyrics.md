# Time the lyrics of Mozart's and Verdi's Requiems

## Ask

When the songs of these two artists are playing, the lyrics are not selected or matching what's being sung:
assets/Mozart, assets/Verdi

## Opus 5.5

**Cause.** In both works only each number's heading line had a time, and every lyric line was `"time":null`. In Auto
mode the app highlights the latest *timed* line and skips untimed ones, so the heading (e.g. "No. 1 · Introitus")
stayed highlighted for the whole number.

**Fix.** Every lyric line in the 14 `*.timing.js` files now has a start time (3 Verdi lines deliberately left untimed,
see below), and `work.txt` / `work.pdf` were regenerated.

How the times were found:

- **Mozart:** the YouTube video named in `assets/Mozart/Requiem/notes.md` (Warsaw Philharmonic, 2019) has hand-made
  Latin subtitles. Its audio was aligned to the Böhm LP with chroma DTW, and each subtitle's start was mapped onto
  the LP. The alignment reproduced the existing hand-placed headings within 2 s. The mapped times were checked against
  stable-ts forced alignment (within about 1 s where it is confident) and free Whisper transcription of the solos.
- **Verdi:** no video with soft subtitles was found; the Currentzis / musicAeterna video (sdYrKM1pApQ) has burned-in
  Latin subtitles, which were OCRed (macOS Vision) and mapped onto the Reiner LP the same way. Several sections needed
  direct evidence from the LP instead: Whisper on the solos, stable-ts, loudness, voice-band energy, pitch, and chroma
  self-similarity (Agnus Dei).

Lyric rows changed (same text and translations, copied from existing rows):

- Mozart: added rows for long returns of text: the Dies irae coda, the second Lacrimosa pass, the second Hostias
  stanza, the Benedictus repeats, and the second "Lux aeterna / cum sanctis / quia pius es" pass (17 rows).
- Verdi: added 5 repeat rows (Liber scriptus, Lacrymosa, Sanctus "Pleni sunt", Lux aeterna "cum sanctis", soprano
  "Libera me" over the fugue). Reordered to match the music: the Dies irae stanza is sung twice before the two
  "Quantus tremor" stanzas; in Libera me the chorus's first "Libera me … tremenda" comes before the soprano's
  "dum veneris".
- Verdi Chapter 3: "Quantus tremor / quando judex / cuncta stricte" after the last Dies irae return are left untimed:
  nothing is sung there in either recording (orchestra only before the Lacrymosa).

Less certain times (worth a listen): Verdi Kyrie's final "Kyrie eleison" (684.6), the second Rex tremendae pass,
the Agnus Dei chorus statements 4 and 6, the first "Quantus tremor" stanza (79–90), Lux aeterna's second bass
"Requiem aeternam" (168.5); Mozart's "Christe eleison" (double fugue, sung together with Kyrie).

Checked in the app (http-server, Chrome): seeking to sample times highlights the expected line in both works.
Nothing committed.
