# Declick Mozart Requiem, Chapter 2

## Ask

I can hear noise at the beginning of /Users/weiping/repoMy/songswords99.github.io/assets/Mozart/Requiem/Chapter2.mp3,
and at 14 second of /Users/weiping/repoMy/songswords99.github.io/assets/Mozart/Requiem/Chapter2.mp3

## Opus 5.5

Both noises were vinyl clicks, and I've removed them. I replaced
[assets/Mozart/Requiem/Chapter2.mp3](../../assets/Mozart/Requiem/Chapter2.mp3), but haven't committed anything.

**What the noise was:**

- **At the beginning:** the first 2.9 s are the needle in the LP's lead-in groove, before the music starts at
  2.915 s. That stretch is only crackle (dozens of clicks) and rumble.
- **At 14 s:** a burst of about a dozen clicks within 30 ms (14.27–14.31 s), in both channels. The whole file has
  clicks like these, about 500 a minute in the left channel and 770 in the right. On Nov 18 only the steady hiss
  was removed; nothing was done about clicks.

**What I did:** I started again from the untouched Internet Archive file in the backup mirror and wrote
[scripts/denoise-audio-v2/declick.py](../../scripts/denoise-audio-v2/declick.py):

1. **Find and repair the clicks.** It finds samples that the surrounding music can't predict and rebuilds only
   those, 0.3% of the file. ffmpeg's `adeclick` either changed 1.6% of the file or missed most of the 14 s burst.
2. **Same hiss reduction as before.** I first checked that the Nov 18 recipe reproduces the file it made.
3. **Cut above 16.5 kHz.** The music in this file stops at 16 kHz. Above that there was only a faint smear left
   by each click.
4. **Silence the lead-in.** The file is silent until 2.85 s, then fades in over 60 ms, just before the first chord.

**Checks** against the file it replaces:

- Same length and alignment, so the lyric timings are still right.
- Same tags and cover art.
- Loudness after 3 s is unchanged.
- Loud passages with no clicks are unchanged in every frequency band (within 0.08 dB).
- Clicks standing out by more than 15 dB fell from 63 to 0 in 3–30 s. The 14.27 s burst went from +23 dB to
  +5 dB above the surrounding music, which is within normal variation.
- The 42 bursts still standing out later are the soloists' "s" sounds at 112–119 s ("Sed signifer sanctus").
  They are the same as in the old file.
- The repo's `verify.py` flags a high-frequency loss in the loudest frames. Those frames contained clicks, and the
  loss is the click energy that was removed.

I can't listen to the file, so please play the beginning and 14 s. The other five movements (and probably the
Messiah and Verdi LP rips) have the same kind of clicks. I can run the same script on them if you like.

Changed: `assets/Mozart/Requiem/Chapter2.mp3`, new `scripts/denoise-audio-v2/declick.py`, and notes in
`scripts/denoise-audio-v2/README.md`, `scripts/README.md` and `README.md`.
