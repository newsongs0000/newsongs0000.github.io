# Add the "Sleeping" artist with 音の日 (videos from #音の日)

## Ask

Add an "artist" titled Sleeping, with the first song titled "音の日", with the following "movements", from the twitter
hash https://x.com/hashtag/%E9%9F%B3%E3%81%AE%E6%97%A5, I hand picked some, excluded loud ones, clear conversations
which do not help people fall into sleep:

- https://x.com/MihamaTown_Mie/status/2129342556332839366/video/1 - 三重県御浜町
- https://x.com/MihamaTown_Mie/status/2129538927896006730/video/1 - 三重県御浜町
- https://x.com/nauru_japan/status/2129568222936740347/video/1 - ナウル共和国
- https://x.com/enjoydorone/status/2129566031148662984/video/1 - 七里御浜の海2025
- https://x.com/goyaman366/status/2129532762935951478/video/1 - 八重山の静かな波
- https://x.com/kasashimamozoku/status/2129324904042618932/video/1 - 笠島海水浴場電車雨が降り
- https://x.com/nomaoi_official/status/2129335004065128454/video/1 - 相馬野馬追進行の合図法螺貝の音
- https://x.com/642cassi/status/2129526587779612912/video/1 - 電車交差点
- https://x.com/teda186/status/2129568245997056283/video/1 - 多良間島八月踊り父母に別れを告げる歌
- https://x.com/kojimayarecruit/status/2129370670664655049/video/1 - 新潟県波打際の風景
- https://x.com/MMCjpn/status/2129380402619940990/video/1 - 三菱新型『パジェロ』
- https://x.com/mokarailway1988/status/2129500573615677911 - 真岡鐵道SLの釜の中

Play the videos, since these videos are short, but please keep sizes small.

## Answer

### Video playback in the app

The app played only audio. A movement can now have `video: "ChapterN.mp4"` in `work.js` instead of `audio`:

- `index.html` and `index1.html` have a `<video id="video" playsinline>` in the song area. `app.js` (new VIDEO
  section) keeps `audio` as the selected movement's element, `<audio>` or `<video>`. All media listeners are added
  with `onMedia()`, which ignores the element not in use, so the controls, progress bar, keyboard, URL position,
  Prev/Next, auto-advance and lyrics timing work the same for both. MP3 movements still use `<audio>`, which a phone
  keeps playing with the screen off.
- The video fills the lyrics area, whole (`object-fit: contain`), above the background and under the lyrics, neither
  dimmed nor blurred. Where its shape differs from the area's, the background (graphics or blurred picture) shows
  beside it. Before playback the movement's picture covers it as usual; it fades in when playback starts.
- Mute applies to both elements. On the silent page both elements go through the Web Audio gain-0 node.
- A video without lyrics shows no "No lyrics available" message. Timing files follow the video's name
  (`ChapterN.timing.js`), so a video can have timed lyrics later.

### The media

- Downloaded with yt-dlp (no login needed): 12 videos, 5.5–60 s, 5.7 min in total, 150 MB.
- Encoded small: 480 px on the short side, at most 30 fps, H.264 CRF 33, AAC 96 kb/s, faststart. That is **19 MB** in
  all, plus 0.6 MB of still frames (`ChapterN.jpg`, shown before playback, with "title by @handle" captions).
- Loudness ranged from −37 to −15 LUFS. Each clip was brought to **−23 LUFS** with a fixed gain (5 dB softer than the
  music works), with peaks limited to −6 dBFS (softens car doors and firebox crackle), a 0.5 s fade in and a 1 s fade
  out (sound and picture), so the clips run into each other gently.

### Data

- `assets/Sleeping/artist.js`: "Sleeping", with a short bilingual bio, and registered in `APP_DATA.artistFiles`.
- `assets/Sleeping/OtoNoHi/work.js`: 音の日 (Day of Sound), 12 movements I–XII with your titles, English
  translations, the poster as voicing, and each post's URL, time (JST) and text in the movement's `description`. The
  work description (info pane) explains the Day of Sound (6 December, Edison's phonograph, 1877; set by the Japan
  Audio Society in 1994) and credits every poster.
- README: the Video bullet in the screen layout, `video` in the work.js example and data reference, and the project
  structure entry.

### Tested (Chrome, via http-server)

Picture before playback, playback, ⏭ to the end and auto-advance to the next clip, Prev to a Mozart MP3 and Next back,
pause, Image mode with a portrait video, the silent page `index1.html`, and the phone-width layout. The only console
error is the expected 404 for each clip's missing `.timing.js` (no lyrics).

### Notes

- The videos belong to their posters. They are credited and linked, but they are now published on GitHub Pages.
- Auto-advance goes on from the last clip (XII) to Verdi's Requiem, as data order goes from artist to artist. For
  sleep, it may be better to stop at the end of the Sleeping work. I can add that if you want.
- Nothing was committed.

---

## Ask 2

Add feature of repeat playing mode to view options:
level: artist, song
order: random, sort - use icon only

## Answer 2

A new last row in VIEW OPTIONS: **Repeat: [Artist] [Song] [in-order icon] [random icon]**.

- **Level:** Artist and Song are toggles. Artist repeats every movement of the selected movement's artist, and Song
  every movement of its work. Clicking the lit button again stops repeating, which is the default. So there is no
  separate Off button, and the row fits the 280 px pane.
- **Order:** icon-only buttons, enabled while repeating:
  - **In order** (lines and a down arrow): the tree's order (works alphabetical, then movements), wrapping around.
  - **Random** (crossed arrows): each movement once in a shuffled order, starting from the selected one. Then a new
    shuffle starts, which never begins with the movement just played.
- **Playback:** while repeating, a movement's end and Prev/Next follow the repeat order and wrap. Prev/Next are
  never disabled then. ▶ on a selected work or artist starts at a random movement in random order.
- **URL:** kept in `repeat` (off | artist | song) and `repeat-order` (sort | random).
- **Changes:** `index.html`, `index1.html` (the row), `common.css` (icon styles), `app.js` (REPEAT section;
  `goToNeighbor` now drives Prev/Next and auto-advance; `updateNavButtons`, `playSelection`) and the README (View
  Options list, a new Repeat section, and both URL parameters).

### Tested (Chrome)

- **Song + in order:** XI → XII → I (wrap). Prev goes I → XII. When a movement ends, I starts playing.
- **Song + random:** 24 Nexts gave two full rounds of all 12, never the same clip twice in a row.
- **Artist + in order (Huagu opera):** 打鸟 → 刘海砍樵 (3 movements) → 刘海砍樵 李左 (4 movements) → 打鸟 again.
- **Artist + random:** ▶ on the selected artist started at a different clip each time.
- **Off:** clicking the lit level turned repeat off and disabled the order icons.
- **Reload:** the settings came back from the URL.
- **Row width:** the row fits in the left pane.

Not committed.

---

## Ask 3

The two modes buttons should be checkboxes in one group; and the repeat levels are same

## Answer 3

The Repeat row now uses check boxes, styled like the Show row: **Repeat: ☐ Artist ☐ Song | ☑ ⇣ ☐ 🔀**.

- **Two groups:** the levels (Artist, Song), then the order (in order, random), set apart by a thin line. The order
  boxes are labeled with icons only.
- **At most one box ticked in each group:** ticking one unticks the other.
- **Levels:** unticking the ticked level stops repeating. Neither ticked is the default.
- **Order:** one box always stays ticked, so unticking it has no effect. The order group is greyed out and disabled
  until a level is ticked.
- **Unchanged:** the behavior and the URL parameters (`repeat`, `repeat-order`).
- **Changes:** `index.html` and `index1.html` (`#repeat-options` with `#repeat-levels` and `#repeat-order`),
  `common.css` (the row joins the check-box row styles; the button styles were removed), `app.js` (check-box
  handlers), and the README.

Tested in Chrome:

- **Each tick and untick:** the URL followed each change.
- **Order group:** unticking the ticked order box leaves it ticked.
- **Turning repeat off:** the order group is disabled.
- **In order:** Song + in order wraps XI → XII → I → II.
- **Layout:** the row fits on one line in the 280 px pane.

Not committed.

---

## Ask 4

I requested the last change is b/c the four buttons do not show the selection status on mobile devices; I don't like
the checkboxes, undo this change, but fix the issue on mobile

## Answer 4

- **Undone:** the check-box change (Ask 3). `README.md`, `app.js`, `common.css`, `index.html` and `index1.html` were
  restored from HEAD (`c52d425`, the button version).
- **Cause:** a touch screen keeps `:hover` on the last button tapped, and on a computer it goes away when the mouse
  moves off. `.ctrl-btn:hover` gives a gold border and bright text, which looks *more* selected than the pressed
  state (`.active`: a dark fill and a grey border). So after tapping Song (or Artist) again to stop repeating, it
  still looked on. Reproduced in Chrome's phone emulation: Song had `active=false`, but its border was gold.
- **Fix (`common.css`):** in the existing `@media (hover: none)` block (where the play button already got the same
  treatment), `.ctrl-btn:hover:not(.active)` keeps the normal look. On a touch screen, every button now shows only
  its real state. Buttons with colors of their own (play / pause, Rec) set them with an id selector, which still
  wins.
- **Tested** in phone emulation (390×844, touch): Song on, Random, Artist on, Artist off. Each step showed the right
  buttons lit, including the one just tapped off. Computers are unaffected (the rule applies only without hover).

Not committed.

---

## Ask 5

Some songs are too loud, some too low; make them close to the same level; If possible, make the transition smooth

## Answer 5

**Before:** the 83 movements ranged from −26.1 to −16.1 LUFS (a 10 LU spread). The quietest were Chinese Requiem VI
and Verdi's Lux aeterna, and the loudest Verdi's Sanctus. The 音の日 clips were at −23 LUFS on purpose. Several
files start or end in mid-sound: Huagu cuts, LP bands of continuous music (Mozart, Verdi), and the Chinese Requiem.

**Target:** −18 LUFS, the level most newer works already had. Files within 1.5 LU of it were left alone, which keeps
git churn down (`.git` is already 1.4 GB).

**New script:** `scripts/level-loudness/level.py` (documented in `scripts/README.md`). It reports by default, and with
`--apply` it levels, in place, each file that is >1.5 LU off or starts / ends in mid-sound:

- **Gain:** one fixed gain, so the dynamics inside a movement are kept.
- **Limiter:** at −1.5 dBFS, delay compensated, so the lyrics' timing doesn't move.
- **Fades:** 0.3 s in / 1.5 s out, only where the file starts / ends in mid-sound.
- **Size:** MP3s are re-encoded at their original average bitrate, so sizes stay the same (the published tree is 842
  MB of the 1 GB Pages limit). The cover picture and tags are kept.
- **Tag:** each leveled file gets `level_loudness`, so later runs skip it. Re-checking a fade after the fact proved
  unreliable, and a second pass would only lose quality.

**Applied:**

- **MP3s:** 39 of them, all from the originals in git, in one pass. Now −18.0 to −18.2 LUFS, peaks ≤ −1.3 dBFS.
  Durations are unchanged, the time offset against the originals is 0.00 ms, and the files are 15 MB smaller in
  total.
- **Videos:** the 12 videos' sound was re-encoded from the downloads at −18 LUFS (limiter −1.5 dBFS). The work.js
  description no longer says −23 LUFS.
- **Result:** all 83 movements now range from −19.5 to −16.7 LUFS (stdev 0.4).
- **Chinese Requiem:** it needed up to +8 dB. The limiter acts on 0.3–1.4% of each movement (accents), mostly by less
  than 3 dB.

**Smooth transitions:** each work is at the same level as the next, and the fades remove the abrupt starts and stops
where movements were cut from longer recordings. Fades are baked into the files rather than done in the app. iPhones
ignore `audio.volume`, and Web Audio would silence the page opened from `file://` in Chrome and stop in the
background on iOS.

**Notes:**

- When committed, the 39 changed MP3s (438 MB) add about that much to `.git`.
- Checked in the app: Chinese Requiem VI plays with its full length (10:55), and its lyrics stay in step.
- The 39 MP3s, README.md, scripts/README.md and the Sleeping work.js are not committed.

---

## Ask 6

I want to change the Sleeping aritist only

## Answer 6

- **Reverted:** the 39 leveled MP3s of the other artists were restored from git (`git restore`), so they are
  byte-for-byte the originals again.
- **Kept:** Sleeping's 12 videos stay at −18 LUFS, as committed in `06826d0`. The script reports 0 of 12 to level.
- **Wording:**
  - The Sleeping work.js description now says "−18 LUFS, about as loud as most other works" (Chinese: 与大多数作品相近).
  - README.md: the Loudness note now says only Sleeping has been leveled, and the "every movement is at −18 LUFS"
    note was removed from Project structure.
  - scripts/README.md: "Applied … to Sleeping only"; the Chinese Requiem numbers are marked as a trial, not kept.
- **Unchanged:** the script `scripts/level-loudness/level.py` (committed by the user) is kept as a tool.

Not committed: README.md, scripts/README.md, the Sleeping work.js and this record.

---

## Ask 7

When repeat mode is on, if a movement is shorter than 1 minute, repeat the movement until it is played more than 1
minute

## Answer 7

- **Behavior:** in `app.js` (REPEAT), `REPEAT_MIN_SECONDS = 60`. When a movement ends while repeating, if it is
  shorter than that, `replayShortMovement()` adds its length to `repeat.played`. While the total is not yet over 60
  s, it seeks to 0 and plays again, in place: no reload, so the picture doesn't come back between plays. After that,
  the usual auto-advance follows.
- **Reset:** `loadMovement` resets `repeat.played`, so Next / Prev, a click in the tree or auto-advance start the count
  anew.
- **Examples:** a 5.5 s clip plays 11 times (60.3 s), a 22 s clip 3 times, a 31 s clip twice; a clip of 60 s or more
  plays once. Without repeat, nothing changes.
- **Tested in Chrome at 16× speed:** with repeat on, X (5.48 s) ended 11 times and XI followed, playing. VII (60.2 s)
  played once, then VIII. With repeat off, X played once, then XI.
- **Docs:** README Repeat section updated.

Not committed.

---

## Ask 8

if a movement is shorter than 1 minute, repeat the movement no more than 3 times

## Answer 8

- **Change:** `REPEAT_MAX_PLAYS = 3` in `app.js` (REPEAT), counted in `repeat.plays` and reset in `loadMovement` with
  `repeat.played`. While repeating, a movement shorter than a minute plays again until it has played for more than a
  minute, or 3 times, whichever comes first. "No more than 3 times" was read as 3 plays in all.
- **Examples:** 5.5 s → 3 plays (16.4 s), instead of 11; 22 s → 3 plays (65.4 s); 31 s → 2 plays; 60 s or more → 1.
- **Tested in Chrome at 16× speed:** X (5.5 s) ended 3 times, I (22 s) 3 times, II (31 s) twice, VII (60 s) once.
- **Order:** the movement after each followed the user's new order of 音の日 (commit 3f18dc8: VII, IX, XI, VIII, XII,
  VI, X, I, II, III, IV, V), e.g. X → I.
- **Docs:** README Repeat section updated.

Not committed.
