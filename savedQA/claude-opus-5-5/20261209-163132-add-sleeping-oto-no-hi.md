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
