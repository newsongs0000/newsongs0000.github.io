# MP3 Song Player with Lyrics Highlighting

OnePageMP3 is an MP3 song player built with plain HTML and JavaScript. While a song plays, it shows several lines of
lyrics and highlights the line being sung. A movement can also be a short video, shown in the lyrics area, or text
only, with no recording, such as the chapters of the Bible (和合本 with the World English Bible or the King James Version
beside it), read verse by verse.

- **One page, offline.** No server, build step, framework or internet connection is needed: open `index.html` and play.
- **No dependencies.** It is plain HTML5, CSS Grid and ES6+ JavaScript, using the browser's `<audio>` element (and its
  `<video>` element for a movement that is a video).
- **Lyrics follow the music.** Each lyric line can have a start time, which you record in the app as the music
  plays. Lines with no times are spread evenly over the song as an approximation.

## Contents

- [MP3 Song Player with Lyrics Highlighting](#mp3-song-player-with-lyrics-highlighting)
  - [Contents](#contents)
  - [Running the app](#running-the-app)
    - [Running an HTTP server](#running-an-http-server)
  - [Screen layout](#screen-layout)
  - [Playing music](#playing-music)
    - [Silent and sound pages](#silent-and-sound-pages)
    - [Repeat](#repeat)
  - [Lyrics highlight modes](#lyrics-highlight-modes)
  - [Maximized lyrics](#maximized-lyrics)
  - [Keyboard shortcuts](#keyboard-shortcuts)
  - [Configuration (URL parameters)](#configuration-url-parameters)
  - [Flow: timing the lyrics](#flow-timing-the-lyrics)
    - [1. Record](#1-record)
    - [2. Check](#2-check)
    - [3. Save to the project](#3-save-to-the-project)
    - [4. Tidy up and commit](#4-tidy-up-and-commit)
    - [Other timing buttons](#other-timing-buttons)
  - [Flow: modifying lyrics](#flow-modifying-lyrics)
  - [Flow: adding an artist, work or movement](#flow-adding-an-artist-work-or-movement)
    - [1. Put the media in place](#1-put-the-media-in-place)
    - [2. Describe the artist — `assets/<Artist>/artist.js`](#2-describe-the-artist--assetsartistartistjs)
    - [3. Describe the work — `assets/<Artist>/<Work>/work.js`](#3-describe-the-work--assetsartistworkworkjs)
    - [4. Register a new artist in `app.js`](#4-register-a-new-artist-in-appjs)
    - [5. Add the lyrics — `<mp3 name>.timing.js`](#5-add-the-lyrics--mp3-nametimingjs)
    - [6. Check](#6-check)
  - [Data files reference](#data-files-reference)
  - [Project structure](#project-structure)
  - [Browser notes](#browser-notes)
  - [Development workflow](#development-workflow)

## Running the app

**From disk (the usual way).** Double-click `index.html`, or open it as `file:///…/one-page-mp3/index.html`. Every
data file (artists, works, lyrics) is a `.js` file loaded with a `<script>` tag because browsers block `fetch` of
local files.

**Over HTTP (optional).** You can also serve the project folder with a local web server. This is useful when you:

- edit data files often. Over HTTP the app adds a cache-busting query to every data file, so a plain reload picks up
  your edits;
- want to open the app from another device on the same network, such as a tablet or the computer that drives a
  projector.

### Running an HTTP server

Any static file server works, as long as it supports HTTP **Range requests**. Without them the browser cannot seek
in the audio: rewind, fast-forward, the progress bar and clicking a lyric line all jump back to 0:00.

> **Do not use `python3 -m http.server`.** It does not support Range requests, so seeking does not work.
>
> **Do not use `ruby -run -e httpd`.** In Chrome the music starts and then stops at once, or does not start at all,
> after the first time an MP3 is loaded. Chrome keeps the part of the MP3 it has downloaded, and when it asks for the
> next part, this server answers `304 Not Modified` instead of sending the audio.

Run one of these commands in the project folder (the folder that contains `index.html`), then open the URL shown:

| Needs | Command | Open |
|---|---|---|
| Node.js (recommended) | `npx http-server -c-1` | http://localhost:8080/ |
| Node.js | `npx serve` | http://localhost:3000/ |
| Python 3 | `python3 -m pip install rangehttpserver` (once), then `python3 -m RangeHTTPServer` | http://localhost:8000/ |

- **`npx`** comes with Node.js. The first run downloads the server package, so it needs an internet connection once.
- **`-c-1`** turns off `http-server`'s caching, so edited MP3s and pictures are also picked up on reload. Add
  `-p 9000` to use another port, or `-a 127.0.0.1` to accept connections from this computer only.
- **Other devices.** `http-server` lists the addresses it listens on, including the network one (e.g.
  `http://192.168.1.20:8080`). Open that address on the other device. Your firewall may ask whether to allow it.
- **`serve` and links to `index.html`.** `serve` redirects `/index.html?…` to `/index` and drops everything after
  the `?`, so a link such as `index.html?movement=…&bg=image` opens with nothing selected and the default options.
  Leave out `index.html` (`http://localhost:3000/?movement=…`), or use `http-server`, which keeps the link as it is.
- Press **Ctrl+C** in the terminal to stop the server.

To check that a server supports Range requests, ask it for part of an MP3. It should answer `206`, not `200`:

```bash
curl -s -o /dev/null -w '%{http_code}\n' -H 'Range: bytes=0-99' \
  http://localhost:8080/assets/HuangAnlun/ChineseRequiem/Chapter1.mp3
```

Passing this check is not enough on its own: the Ruby server above passes it and still fails in Chrome. Play an MP3,
reload the page, and play it again to be sure.

Browser recordings of lyrics timing are stored per origin, and the port is part of the origin. A recording made at
`http://localhost:8080` is not visible at `http://localhost:3000` or from `file://`. Use the same server and port each
time, or Save the recording to its `.timing.js` file (see [Flow: timing the lyrics](#flow-timing-the-lyrics)).

## Screen layout

```
┌───────────────┬─────────────────────────────────────────────────────────────┐
│ ♫ / Lyrics    │ ◀◀  −15s  ▶  +15s  ▶▶  ━━━━━━━━━━━●━━━━━━━━━━━  1:23/5:40  ⤢ │  playback controls
│ SONGS       ˄ ├─────────────────────────────────────────────────────────────┤
│ ▾ Artist      │ ◀ Prev               Work · Movement                 Next ▶ │  song navigation
│   ▾ Work      ├────────────────────────┬────────────────────────────────────┤
│     1. Mvt    │   lines above (dimmed) │   their translations               │
│     2. Mvt    │ ▌ CURRENT LINE         │   ITS TRANSLATION (highlighted)    │  lyrics
│ ▸ Artist      │   lines below (dimmed) │   their translations               │
│ ▸ Artist      │                        │                                    │
│               ├────────────────────────┴────────────────────────────────────┤
│ LYRICS TIMING │ Artist · Work Op. (year) · Premiere: … │ Description      ˅ │  info pane
│   (collapsed) │                                                             │
│ VIEW OPTIONS ˅│                                                             │
│ Lyrics:[Auto| │                                                             │
│ Manual]       │                                                             │
│ Show: ☑ Orig  │                                                             │
│   ☑ Transltn  │                                                             │
│ Font: A− A+   │                                                             │
│ BG:           │                                                             │
│ [None|Graph…] │                                                             │
└───────────────┴─────────────────────────────────────────────────────────────┘
```

- **Left navigation pane**
  - **Tree.** Artists, then works, then movements. Artists are sorted alphabetically by `nameSort` and works by
    `titleSort`. Movements keep the order they have in `work.js`. Artist and work folders start collapsed; click one
    to open or close it. Opening an artist or a work also selects it, unless music is playing (so browsing the tree
    never stops it): its picture (`thumbnail`) and information show, nothing plays yet, and ▶, Space or a click on the
    picture plays its first movement (an artist's: the first movement of its first work in `workFiles`); **Next**
    selects that movement and **Prev** the movement before it. Closing an artist or a work changes nothing. The
    selected artist, work or movement is highlighted. Opening `index.html` selects nothing (unless the URL names a
    movement, work or artist): the lyrics area asks you to open **SONGS** and select a song, and ▶, Space or **Next**
    starts the first movement in the tree. The tree is under a **SONGS** title bar, whose
    arrow button opens the tree and collapses it to that bar again. It is collapsed by default; the state is kept in
    the `songs` URL parameter (`open` or `collapsed`). On a wider window the panels below the tree stay at the bottom of
    the pane when it is collapsed.
  - **LYRICS TIMING panel.** Docked near the bottom of the pane and collapsed by default, showing its title and a `^`
    button; open it with the button. Not shown on a smartphone. See [Flow: timing the lyrics](#flow-timing-the-lyrics).
  - **VIEW OPTIONS panel.** At the bottom of the pane, under the LYRICS TIMING panel, holding the rows below. It is
    collapsed by default to its title and an arrow button (on any screen); the arrow opens it and closes it again. The
    state is kept in the `view-options` URL parameter (`open` or `collapsed`).
  - **One panel at a time.** Opening SONGS, LYRICS TIMING or VIEW OPTIONS collapses the other two. The INFO pane
    under the lyrics is independent of them: opening or collapsing it leaves them as they are, and the other way
    round.
  - **Lyrics: Auto | Manual** (the first row of the VIEW OPTIONS panel) switches the
    [highlight mode](#lyrics-highlight-modes). The player starts in Manual.
  - **Show: ☑ Orig ☑ Transltn** (Original and Translation, under them) chooses which lyrics the panel shows, and which titles the top
    bar shows. See **Translation** below.
  - **Bible English ver: WEB | KJV** (only for a work with more than one translation, such as the books of the Bible,
    and only while Translation is shown) picks which translation the translation column shows: the World English
    Bible (the default) or the King James Version. See **Translation versions** below.
  - **Audio: ☑ Mute** (not on `index1.html`, see [Silent and sound pages](#silent-and-sound-pages))
    silences the audio without stopping it. The music keeps playing with no sound, so the lyrics are highlighted, the
    progress bar moves and the keyboard works exactly as usual. This suits showing the timed lyrics while the music is
    performed live. Your choice stays when you go to another movement, and is kept in the `mute` URL parameter. On
    `index1.html` the row is just **Font:** (the lyrics size buttons), because the audio is always silent.
  - **BG: None | Graphics | Image** (Background) chooses what is behind the lyrics panel. See **Background** below.
  - **Image set: 1 | 2** (only in the Image background mode, for a movement that has two sets of
    pictures, such as 安魂曲) picks which set the Image background shows. See **Background** below.
  - **Repeat: Artist | Song**, then two icons, **in order** (lines and a down arrow) and **random** (crossed arrows)
    (the last row) plays the selected movement's artist or song (work) over and over, in order or shuffled. See
    [Repeat](#repeat).
  - **Smartphone layout** (window 700 px wide or narrower). The playback controls are at the top of the screen, then
    the navigation pane, then the rest of the player (song navigation, lyrics, info pane). The navigation pane is as
    tall as its content (the tree and the View Options panel) up to 64% of the height, then the tree scrolls. The
    lyrics take the rest, so the song navigation and lyrics move up when you collapse tree folders or the whole
    **SONGS** panel. The **SONGS** title bar stays at the top of the pane while the tree scrolls. The LYRICS TIMING
    panel is not shown.
- **Playback control section** (the top bar of the right pane; hidden when there is nothing to play, see **Text
  only** below). These are the playback buttons: ◀◀ rewind to the
  beginning, −15s, ▶ / ❚❚ play/pause, +15s, ▶▶ fast-forward to the end, and **⌖** (sync), which scrolls the lyrics
  back to the highlighted line (in Auto mode the line being played) and shows it in the center, e.g. after you
  scrolled the lyrics to read ahead. Next to them are a draggable progress bar
  and the elapsed / total time, then, a little apart at the right end, the **⤢** (maximize) button, which shows only the lyrics (see
  [Maximized lyrics](#maximized-lyrics)). In the smartphone layout the buttons look as they do on a computer, the time and **⤢** are at
  the right end of the button row (on a row of their own on a very narrow screen, below about 350 px; at 380 px or
  less the buttons are a little narrower so that 360 px still fits), and the progress bar
  is always on a row of its own below them.
- **Song navigation section** (below the playback controls)
  - **◀ Prev / Next ▶** go to the previous or next movement. If music is playing, the new movement starts playing.
    While repeating, they follow the repeat order and wrap around (see [Repeat](#repeat)).
  - **Now playing** shows the work title and the movement number and title, then both translations (if any)
    after them, without parentheses, e.g. "安魂曲 I. 永远安息  Requiem I. Eternal Rest". It follows the **Show**
    check boxes: with only Original checked it shows "安魂曲 I. 永远安息", and with only Translation checked
    "Requiem I. Eternal Rest" (a title without a translation shows its original). While the lyrics panel shows two
    columns, the song navigation bar is split the same way: the original titles are centered over the original lyrics and the
    translations over the translations. Dragging the divider moves both. On a mobile device (or in a window
    700 px wide or narrower) in portrait there is no room for the work titles: only the movement titles are shown,
    cut to their first 20 characters. In landscape the work titles are shown too, and a title that doesn't fit ends
    with "…".
- **Song playing section (lyrics)**
  - **Video.** A movement with a `video` in `work.js` (an MP4, in place of its `audio`, e.g. the clips of 音の日) plays
    it in the lyrics area: the video fills the area, whole, under the lyrics (if it has any), neither dimmed nor
    blurred. The background shows beside it where its shape differs from the area's (e.g. a portrait video in a wide
    window). Before playback the movement's picture covers it, as for any movement (see **Picture** below); the video
    fades in when it starts. All the playback controls, Mute, Max, Prev / Next and auto-advance work as for an MP3. A
    video without lyrics shows no "No lyrics" message. A phone keeps playing an MP3 with the screen off, but may pause a
    video.
  - **Text only.** A movement with no `audio` or `video` in `work.js` (each chapter of the Bible's two artists,
    圣经旧约 Bible Old Testament and 圣经新约 Bible New Testament) has only its
    lines, which it reads from the file named by its `timingFile`. With no audio position to follow, its lines are
    stepped by hand in **either** highlight mode, as in Manual: ↓ / → for the next line, ↑ / ← for the previous one, a
    swipe, or a click on a line. It starts with no line highlighted. Space does nothing, and there is no picture
    over the text. With nothing to play, the playback control section is hidden, so the song navigation and the
    lines move up; the song navigation bar has **⌖** (sync) and **⤢** (maximize) after **Next ▶** instead. The same
    goes for a selected work or artist whose movements are all text only (a book of the Bible, or a testament). Prev / Next go to the chapter before or after, across books (and from
    Malachi to Matthew, across the testaments).
  - **Movement heading.** The number and title, then the subtitle (e.g. the Bible references) and the voicing.
  - **Lyric lines.** The current line has a gold left border, a tinted background and a larger font. Up to 4 lines
    above and 4 below it use the "above" and "below" colors. Lines further away are faded. The current line is kept
    centered vertically. In the smartphone layout the lines are half the size they are in a wider window (maximized
    too); **A− / A+** scale them from there (80% by default; click the percentage to go back to it). The size is kept
    in the `font` URL parameter.
  - **Translation.** If any line of the movement has a `"translation"` (see
    [Flow: modifying lyrics](#flow-modifying-lyrics)), the panel is divided into two columns: the original lyrics on
    the left and the translation on the right. The column with the Chinese lyrics gets 45% of the width and the other
    column the remaining 55%, since Chinese usually needs less room. The work's `language` and `translationLanguage`
    in `work.js` tell which column that is: for 安魂曲 (`language: "zh"`) the left one, for Messiah
    (`translationLanguage: "zh"`) the right one. If neither is Chinese, the original gets the 45%.
    Each line and its translation share one row, so they are highlighted
    together and stay level even when one of them wraps. The translation column has its own movement heading, made from
    the movement's `titleTranslation`, `subtitleTranslation` and `voicingTranslation` in `work.js`. Movements without
    translations keep one full-width column.
  - **Original / Translation check boxes.** Both are checked by default, which gives the two columns above. Uncheck
    **Transltn** to show only the original lyrics, or **Orig** to show only the translation, each in one
    full-width column. With only Translation checked, a line without a translation shows its original text, and so
    does a movement with no translations at all. At least one box must stay checked, so the last checked box is
    disabled. The highlighted line stays the same when you change them. The choice applies to every movement and is
    not saved: reloading the page checks both again.
  - **Translation versions.** A work may have several translations: each line's `"translation"`, `"translation2"`,
    `"translation3"`, … in its `.timing.js` files, named by `translationVersions` in `work.js` (in that order). The
    **Bible English ver** row then has one button per translation, named after it, e.g. **WEB | KJV** in the books of
    the Bible. The first is shown by default. A translation is picked by its name, so the choice applies to every
    work that has it, and a work that does not shows its first instead. Picking a work's first goes back to the
    default. The choice keeps the highlighted line and is kept in the `translation`
    URL parameter (e.g. `kjv`; none for the default). The info pane says which is selected (see **Bottom info
    pane**).
  - **Divider.** Drag the line between the two columns to change their widths (from 20% to 80% for each column).
    It turns gold under the mouse. Double-click it to go back to 45% for the Chinese column. The new width belongs to
    the Chinese column, so it keeps it when you go to a work that has its Chinese lyrics on the other side. It is kept in the
    URL parameter `chinese-width` (a percent, 20 to 80), so reloading or sharing the link restores it.
  - **Picture.** The selection's picture covers the lyrics until playback starts (a click on it plays): a selected
    artist's `thumbnail` (a portrait of the composer; else its first work's), a selected work's `thumbnail` (a
    picture of the work itself, e.g. a page of its autograph score), or a selected movement's `background`
    (`background2` in image set 2), else its own
    `thumbnail`, else its work's (in the Image background mode, a movement's background picture fills the area
    instead: see **Background** below).
    It is a placeholder for the lyrics panels: it has exactly their size (the same side margins), and the picture uses
    its full width, across both columns while the lyrics are bilingual, scaled to fit whole, with its caption right
    below it (the two centered in the area together). It is hidden while the music plays so it never makes the lyrics hard to
    read.
  - **Caption.** While the selection's picture is shown before playback (in either mode), a caption below it
    (in the Image background mode, over it at the bottom) names it: its title, then "by" its painter (or maker), e.g. *Agnus Dei* by Francisco de
    Zurbarán. They come from `backgroundTitle` and `backgroundPainter` in `work.js` (`background2Title` and
    `background2Painter` for image set 2), and for a thumbnail from `thumbnailTitle` and `thumbnailPainter` in
    `work.js` (a work's or a movement's) or `artist.js` (an artist's), e.g. *Wolfgang Amadeus Mozart* by Barbara
    Krafft. A work's thumbnail keeps its caption when a movement without a picture of its own shows it. A `bg-image`
    picture, or a picture without a title, has no caption; the caption goes with the picture when the music starts.
  - **Background.** What is behind the lyrics, chosen with **BG: None | Graphics | Image** in the left pane
    and kept in the `bg` URL parameter (`none`, `graphics` or `image`; `graphics` by default).
    - **None**: the plain page color.
    - **Graphics**: soft colored lights that drift slowly while the music plays and stand still while it is paused.
      Their hue comes from the movement, so each movement has its own colors.
    - **Image**: a picture. Before playback it fills the lyrics area as it is, sharp, with its caption over it at the bottom
      (instead of the thumbnail); when the music starts it blurs and darkens behind the lyrics. It is the `bg-image` URL
      parameter if given (one picture for
      every movement), else the movement's `background` in `work.js`, else its `thumbnail`, else its work's. A
      selected artist or work shows its `thumbnail` as the **Picture** above does. A movement with no
      picture, or one that cannot be loaded, shows the Graphics instead. Every movement of the bundled works has a
      `background` of its own: a public-domain painting from Wikimedia Commons that fits its text, e.g. Zurbarán's
      *Agnus Dei* for "Behold the Lamb of God", or Xu Jihua's *The Wedding at Cana* for 诗篇二十三. The
      `backgrounds.md` file in each work's folder lists them, with their sources and licenses.
    - **Image sets.** A movement may have a second set of pictures, `background2` in `work.js`, picked with
      **Image set: 1 | 2** and kept in the `pictures` URL parameter (`1` by default). 安魂曲 has Christian paintings
      as set 1 (Christian art made in China, from a Tang-dynasty mural to the 1930s paintings of Xu Jihua 徐济华,
      all in the public domain) and Chinese landscape paintings (Song–Yuan) as set 2.
    - **Pictures on this computer only.** A `background` or `background2` may list several files, tried in order
      until one loads. A work can list first a picture in its `local/` folder, which `.gitignore` keeps out of git,
      then a published one: this computer shows the local picture and GitHub Pages, which lacks it, the published
      one. On GitHub Pages the browser's console then reports each missing local picture as a 404; that is
      expected.

    Either way the page color covers the background at 70% (`bg-dim`) and the lyrics get a soft shadow, so they stay
    easy to read. With the system's "reduce motion" setting on, the graphics never move.
- **Bottom info pane.** Shows the artist's name, the work's title with its opus number and year, the premiere
  (`Premiere: …`) and the work's description; for a selected artist, its name and `bio`. Beside the titles (in the
  smartphone layout right below the artist's name, e.g. 圣经新约 Bible New Testament) it lists the `links` of the work (its own,
  else its artist's): their
  `linksLabel` on a line, then each link on a line of its own, indented two spaces, each opening in a new tab, e.g.
  for each testament of the Bible, its books and chapters the World English Bible Updated and the King James Version (both on
  eBible.org); hover for the full name. A link with a `version` (one of the work's `translationVersions`) says which
  translation is selected, i.e. shown, and that the other is available (or, for a version a work does not have,
  "not in this book"):

  ```text
  English:
    WEB ↗ (selected);
    KJV ↗ (available)
  ```

  and after **KJV** is picked in **Bible English ver** the other way round. The arrow button at its
  top right collapses it to an **INFO** title bar, giving the lyrics the room, and opens it again. It is open by
  default; the state is kept in the `info` URL parameter (`open` or `collapsed`). On a mobile device (phone or
  tablet) in landscape the pane collapses by itself, when the page loads or the device is turned; the arrow still
  opens it. Turned back to portrait, it is as you last left it with the arrow (the `info` parameter, which the
  automatic collapse doesn't change).

## Playing music

1. In the left tree, open an artist and then a work (each one's picture and information appear), and click a movement. Its
   lyrics, picture and work information appear.
2. Click the picture, or press ▶ or Space, to play.
3. When a movement ends, the next one starts automatically (while repeating, the next in the repeat order: see
   [Repeat](#repeat)).

The default page, `index.html`, plays the recording's sound (see below). To show the timed lyrics with no sound,
open `index1.html` instead.

### Silent and sound pages

- **`index.html` (default)** is the player with the visible **Mute** check box, unchecked by default. Check it to
  silence the audio, or open the page with `?mute=1`.
- **`index1.html`** is the player with the audio always silent. The Mute check box is hidden and locked, the
  `mute` URL parameter is ignored, and the music still plays silently, so the lyrics, progress bar and keyboard work
  as usual. This suits showing the timed lyrics while the music is performed live. The audio is not muted at the
  element level: on phones a muted `<audio>` element has no audio output to keep time with, and its position races to
  the end of the movement when ▶ is pressed. So the page plays the audio normally into a Web Audio gain node set to
  0, which keeps a real output clock running while nothing is heard (it falls back to muting where Web Audio is
  missing).

The two pages differ only in that check box (and the page title); both use the same `app.js` and `common.css`.

Without repeat, Prev, Next and auto-advance use the **data order**: artists as listed in `APP_DATA.artistFiles` in `app.js`, works
as listed in each artist's `workFiles`, then movements as listed in `work.js`. This order can differ from the
alphabetical order of the tree.

If a movement's MP3 file (or video) is missing, its lyrics still display. The browser console logs a warning.

### Repeat

The last row of the VIEW OPTIONS panel, **Repeat: Artist | Song** and two icons, plays the same music over and
over, e.g. the clips of Sleeping / 音の日 all night.

- **Artist** repeats every movement of the selected movement's artist, all its works. **Song** repeats every movement
  of the selected movement's song (work). Click the lit button again to stop repeating (the default): playback then
  goes on in data order, as above, and stops after the last movement.
- The two icon buttons pick the order (they are enabled while repeating):
  - **In order** (lines and a down arrow; the default) plays the movements as the tree lists them: the works in
    alphabetical order, each work's movements in their order. After the last, the first plays again.
  - **Random** (crossed arrows) plays each movement once in a random order, starting from the selected one, then
    starts a new random order. The new order never starts with the movement just played, so no movement plays twice
    in a row (unless it is the only one).
- While repeating, a movement shorter than 1 minute (such as most of the 音の日 clips) plays again from its start
  until it has played for more than a minute in all, but 3 times at most, then the next movement plays: a 5.5 s clip
  3 times (16.4 s), a 22 s clip 3 times (65.4 s), a 31 s clip twice. It starts again in place, so the picture doesn't come back between the plays.
  **Next ▶** goes on at once.
- While repeating, a movement's end, **Next ▶** and **◀ Prev** follow the repeat order and wrap around, so Prev and
  Next are never disabled. ▶ on a selected work or artist (with no movement selected) starts at its first movement,
  or at a random one in random order.
- Selecting another movement continues the order from it. A movement of another artist (or song) repeats that one
  instead.
- The choice is kept in the URL parameters `repeat` and `repeat-order`, so a reload or a shared link keeps repeating.

## Lyrics highlight modes

Choose a mode with **Lyrics: Auto | Manual** at the bottom of the left pane. The player starts in Manual; to start in
Auto, add the URL parameter `?highlight-mode=auto`.

| | **Auto** | **Manual** (default) |
|---|---|---|
| What moves the highlight | The audio position | The operator: ↓ / → for the next line, ↑ / ← for the previous one, or a click on any line |
| Clicking a lyric line | Jumps the audio to that line's start (see below) | Highlights that line and jumps the audio to its start (not while recording) |
| ← / → keys | Seek 5 s (15 s with Shift) | Previous / next line |
| Typical use | Listening to a recording | Live singing, or [recording the timing](#flow-timing-the-lyrics) |

How Auto mode chooses the current line:

1. If the movement has times (from its `.timing.js` file or recorded in this browser), the current line is the one
   with the latest start time at or before the audio position. Lines without a time are skipped. Before the first
   timed line, no line is highlighted.
2. If the movement has no times at all, the lines are spread evenly over the length of the audio. This is a rough
   approximation.

A text-only movement (no audio or video, such as a chapter of the Bible) is always stepped as in Manual mode, whichever
mode is chosen: see **Text only** in [Screen layout](#screen-layout).

Clicking a lyric line (in either mode) jumps the audio to where that line starts: its time if it has one. A line without
a time is placed evenly between the nearest timed lines before and after it, or the start and end of the audio where
there are none. With no times at all, that is the same even spread as rule 2.

On a touch screen, Manual mode has no arrow keys, so **swipe** on the lyrics instead: up or left for the next
line, down or right for the previous one (at least 40 px). Tapping a line still highlights it. The lyrics do not
scroll by touch in Manual mode; the highlighted line is kept centered.

In Manual mode, a hint (`↓→ next ↑← back`) shows in the corner of the lyrics. The movement starts with no line
highlighted, and the first ↓ highlights line 1; if you press play first, the line being played is highlighted
instead (not while recording), and from then on you move the highlight. Holding a key down advances only one line. ◀◀ (rewind to the
beginning) clears the highlight. Stepping through lines also hides the picture, so lyrics can be shown without any
audio, for example for live singing. When you switch back to Auto, the highlight returns to the audio position.

## Maximized lyrics

The **⤢** (maximize) button, at the right end of the playback controls, hides the left pane, the playback controls, the info pane and the song navigation buttons. Only the "now playing"
title and the lyrics remain, in a larger font. The title bar keeps a play / pause and a Sync button between the
movement title and its translation, the titles and the two buttons together in the middle of the bar (each title cut
with an ellipsis if they don't fit). For a text-only movement (see **Text only** in [Screen layout](#screen-layout))
the **⤢** is in the song navigation bar, and the title bar has only the Sync button. This suits projecting lyrics for
an audience. The keyboard still works:
Space plays and pauses, and the arrow keys seek or step through lines. **Esc**, or the restore button (arrows
pointing in, at the top right), restores the normal layout.

## Keyboard shortcuts

| Key | Auto mode | Manual mode |
|---|---|---|
| Space | Play / pause | Play / pause |
| ← / → | Back / forward 5 s | Previous / next lyric line |
| Shift + ← / → | Back / forward 15 s | Previous / next lyric line |
| ↑ / ↓ | — | Previous / next lyric line |
| Esc | Leave maximized lyrics | Leave maximized lyrics |

The shortcuts also work after you have dragged the progress bar. They do not apply while you are typing in a text
field.

## Configuration (URL parameters)

Add parameters to the page URL. Colors are any CSS color, and `#` must be written as `%23`.

The app rewrites the URL as you change the view options (the mode, Show, translation version, Mute, font size,
divider, panels, background, image set and repeat), so reloading or sharing the link keeps them. It writes only the options that differ
from their default and removes the others, so a page with every option at its default has just the selection in its
URL, e.g. `index.html?movement=old-testament/psalms/ch23`.

| Parameter | Sets | Default |
|---|---|---|
| `above-color` | Text color of the lines above the current line | `#7f94b0` |
| `above-bg` | Background of the lines above the current line | `transparent` |
| `below-color` | Text color of the lines below the current line | `#7f94b0` |
| `below-bg` | Background of the lines below the current line | `transparent` |
| `highlight-mode` | `auto` starts in Auto mode; anything else starts in Manual | `manual` |
| `movement` | The movement selected on load, as `<artist id>/<work id>/<movement id>` (the `id`s in `artist.js` and `work.js`). The app rewrites it whenever you select a movement, so reloading or sharing the URL opens that movement | none: with no `movement`, `work` or `artist`, nothing is selected (▶ or **Next** starts the first movement in the tree) |
| `work` | The work selected on load, as `<artist id>/<work id>`, used when there is no `movement`. The app writes it instead of `movement` when you select a work | — |
| `artist` | The artist selected on load, as `<artist id>`, used when there is no `movement` or `work`. The app writes it instead of them when you select an artist | — |
| `bg` | The lyrics background: `none`, `graphics` or `image` (see **Background** in [Screen layout](#screen-layout)). The app rewrites it when you pick one | `graphics` |
| `repeat` | What plays over and over: `off`, `artist` (the selected movement's artist) or `song` (its work). See [Repeat](#repeat). The app rewrites it when you pick one | `off` |
| `repeat-order` | The order it plays in: `sort` (as in the tree) or `random`. The app rewrites it when you pick one | `sort` |
| `translation` | Which translation the translation column shows, by name in lower case, for a work that has it, e.g. the Bible's `kjv` (see **Translation versions** in [Screen layout](#screen-layout)). The app rewrites it when you pick one, and removes it when you pick the work's first | none: each work's first (the Bible's WEB) |
| `pictures` | Which image set the `image` background shows, `1` or `2`, for a movement that has two (see **Image sets** in [Screen layout](#screen-layout)). The app rewrites it when you pick one | `1` |
| `bg-image` | The picture of the `image` background for every movement, a path relative to `index.html` or a URL, e.g. `assets/Handel/Handel.jpg`. Without it each movement shows its own `background` or `thumbnail` | — |
| `bg-dim` | How much the page color covers the background, in percent (0 to 95). Lower shows more of the picture or graphics; higher keeps the lyrics clearer | `70` |
| `bg-blur` | Blur of the `image` background, in pixels (0 to 40) | `4` |
| `t` | The audio position of the `movement` above, in whole seconds (rounded down), e.g. `83` (used only with `movement`). The app rewrites it about once a second while the audio plays or you seek, so reloading or sharing the URL continues from there; it is removed when you select another movement | `0` |

For example:

```
index.html?above-color=%238888aa&below-color=%23aaaaaa&below-bg=rgba(0,0,0,0.2)&highlight-mode=auto
```

Three settings have no URL parameter yet, so you change them in the source:

- **Current line colors.** `--lyrics-current-color`, `--lyrics-current-bg` and `--lyrics-current-border` at the top
  of [common.css](common.css).
- **Default width of the Chinese-lyrics column** when a movement has translations. `--lyrics-chinese-width` at the
  top of [common.css](common.css), `45%`, and `DEFAULT_CHINESE_WIDTH` in [app.js](app.js), which must match. The other column gets the rest. To change
  it for one link only, use `?chinese-width=` or [drag the divider](#screen-layout).
- **Number of lines above and below.** This is the `4` in `highlightLyricLine()` in [app.js](app.js). Lines further
  away are faded.

## Flow: timing the lyrics

Timing means giving each lyric line the moment it starts in the MP3. Auto mode then highlights the lines exactly. You
record the times in the app by pressing a key as each line starts.

### 1. Record

1. Open the **LYRICS TIMING** panel with the `^` button near the bottom of the left pane.
2. Select the movement. The panel shows how many lines are timed (for example `22 / 37 lines timed`) and where the
   times come from: the `.timing.js` file or `this browser`.
3. Click **● Rec**. This switches to Manual mode, and `● REC` appears in the lyrics corner.
4. Play the audio. As each line **starts** to be sung, press **↓** (or **→**). The highlight moves to that line, and
   the line gets the current audio time.
5. Made a mistake? Press **↑** to go back. Going back records nothing, and advancing again overwrites the time.
6. Click **■ Stop** to end recording. Switching to Auto also stops it.

Recording rules:

- A time is recorded only while the audio is **playing**, and only when you move **forward**.
- Clicking a line works like the keys: it moves the highlight there and records that line's time. While recording,
  a click does not move the audio.
- Each recording builds on the existing times, so you can redo just part of a movement. Use ↑ to put the highlight
  on the line before the part, move the audio to a little before it with the progress bar or −15s, press play, and
  continue with ↓.
- Each recording is saved immediately in the browser's `localStorage`, so it survives a reload.
- A browser recording **overrides the file's times** (never its text) until you **Clear** it.

### 2. Check

Switch to **Auto** and play. Clicking a timed line jumps the audio to that line's start time, which is a quick way to
check single lines.

### 3. Save to the project

Only the `.timing.js` file beside the MP3 goes into the project. A browser recording stays in that one browser.

- **Save** writes the **current** movement's timing as `<mp3 name>.timing.js`, e.g. `Chapter3.timing.js`.
  - In Chrome or Edge, a save dialog opens. Choose the MP3's folder and replace the existing file.
  - In other browsers, the file is downloaded. Move it next to the MP3 yourself.
- **Export to MP3 folders** writes **every** movement that has a timing in this browser in one go. The button shows
  how many there are.
  - In Chrome or Edge, pick the app folder (the one that contains `index.html`) or the MP3's folder. Each file is
    written next to its MP3, and the folder is remembered until the page is reloaded.
  - In other browsers, each file is downloaded. Move each one next to its MP3.
- Saving keeps the text of the lyrics as it is in the file and writes only the new times.

### 4. Tidy up and commit

1. Click **Clear** for the movement. This discards the browser recording, so the app goes back to the file you just
   saved. If you skip it, the old browser recording keeps overriding any later edits to the file's times.
2. Reload the page and confirm that the panel shows `… lines timed · ChapterN.timing.js`.
3. Commit the `.timing.js` file.

### Other timing buttons

- **Load** imports one or more `.timing.js` files (or the older `.timing.json` files) into this browser as
  recordings. You might use it for files a collaborator sent you. Each file names its own movement, so it does not
  matter which movement is selected. After loading, Save or Export them as above.
- **Clear** discards this browser's recording for the current movement and goes back to the times in the file. It
  asks for confirmation first.
- **Clear all** does the same for **every** movement that has a recording in this browser. It asks for confirmation
  first, and is disabled when there is nothing to clear. Use Export first if you want to keep the recordings.

## Flow: modifying lyrics

A movement's lyrics exist in only one place: the `.timing.js` file next to its MP3, e.g.
`assets/HuangAnlun/ChineseRequiem/Chapter1.timing.js`. The app has no other copy. Files such as `Lyrics.txt` are
source material only, and the app does not read them.

1. Edit the text in the `.timing.js` file. Each lyric line is one row:

   ```javascript
       {"time":0.1,"text":" ( Prayerfully 以祷告的心 )"},
       {"time":2.2,"text":"求主"},
       {"time":null,"text":"赐他们永远"},
   ```

   - `"time"` is the line's start in seconds, or `null` if the line has not been timed yet.
   - Each time belongs to the row it is on. When you add or remove a line, add or remove its time with it. A new line
     can start as `"time":null`.
   - Each row is a JavaScript object, and everything inside `onePageMp3Timing(...)` must be valid **JSON**: Save
     writes it with `JSON.stringify`, and **Load** reads it with `JSON.parse`. So put names and strings in double
     quotes (`"time"`, not `time` or `'time'`), separate rows with commas but put none after the last row, and do not
     add comments. A file that breaks these rules may still play, but **Load** rejects it.
   - To show a translation beside a line, add `"translation"` to its row. Rows without one leave the right column
     empty:

     ```javascript
         {"time":2.2,"text":"求主","translation":"O Lord,"},
     ```

     A work with several translations (see **Translation versions** in [Screen layout](#screen-layout)) has the
     second as `"translation2"` in each row, the third as `"translation3"`, and so on. **Save** and **Export** keep the translations.
2. If this browser has a recording for the movement (the panel says `· this browser`), click **Clear**. A recording
   matches times to lines by **position**, so after lines are added or removed its times would land on the wrong
   lines.
3. Reload the page and check the lyrics.
4. Time any new or changed lines as described in [Flow: timing the lyrics](#flow-timing-the-lyrics).

## Flow: adding an artist, work or movement

The paths to `artist.js` files (`artistFiles` in `app.js`) are relative to `index.html`. The `thumbnail` and
`workFiles` in an `artist.js` file are relative to that `artist.js` file, a work's `thumbnail` and a movement's `audio`, `video`, `thumbnail` and
`background` in a `work.js` file are relative to that `work.js` file, and the `audio` in a `.timing.js` file is relative to that `.timing.js` file, so
they are short when the files sit next to each other.

### 1. Put the media in place

```
assets/<Artist>/artist.js
assets/<Artist>/Composer.jpg               # the artist's thumbnail, shown when the artist is selected (optional)
assets/<Artist>/<Work>/work.js
assets/<Artist>/<Work>/work.jpg            # the work's thumbnail, shown when the work is selected (optional)
assets/<Artist>/<Work>/Chapter1.mp3        # audio (or Chapter1.mp4, a video: see video in work.js below)
assets/<Artist>/<Work>/Chapter1-bg.jpg     # the movement's picture, shown before playback (optional)
assets/<Artist>/<Work>/Chapter1.timing.js  # lyrics + timing (optional: no file = no lyrics)
```

**Loudness.** Most works are at about −18 LUFS. [scripts/level-loudness](scripts/README.md#level-loudness) reports
a work's loudness, and with `--apply` brings its files to −18 LUFS, in place, with a short fade where a file starts or
ends in mid-sound. A leveled file is tagged and left alone afterwards. So far only Sleeping (音の日) has been leveled
with it.

```sh
python3 scripts/level-loudness/level.py assets/<Artist>/<Work>          # report only
python3 scripts/level-loudness/level.py --apply assets/<Artist>/<Work>  # level the files that need it
```

### 2. Describe the artist — `assets/<Artist>/artist.js`

```javascript
/* Artist data for OnePageMP3: loaded by app.js from APP_DATA.artistFiles */
onePageMp3Artist({
  id: "anlun-huang",              // unique; used in each .timing.js "composer" field
  name: "黄安伦",                  // shown in the tree and info pane
  nameSort: "Huang, An-Lun",      // tree sort key (optional; defaults to name)
  bio: "黄安伦（1949–），加拿大华人作曲家。",  // info pane, when the artist is selected
  // linksLabel: "English:",       // info pane, for the artist and its works and movements: "English: KJV ↗"
  // links: [{ text: "KJV", title: "King James Version", url: "https://ebible.org/…", version: "KJV" }],
                                  // (optional; version: a name in the works' translationVersions, to say
                                  // "(selected)" or "(available)"; a work.js may have its own links and linksLabel,
                                  // shown instead)
  thumbnail: "HuangAnlun.jpg",    // shown when the artist is selected (optional; defaults to its first work's)
  thumbnailTitle: "黄安伦",        // the thumbnail's caption: title (optional)
  thumbnailPainter: "…",          // ... "by" painter or maker (optional)
  workFiles: [
    "ChineseRequiem/work.js"
  ]
});
```

### 3. Describe the work — `assets/<Artist>/<Work>/work.js`

```javascript
/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "chinese-requiem",          // unique; used in each .timing.js "work" field
  title: "安魂曲",                 // shown in the tree, top bar and info pane
  titleTranslation: "Requiem",    // top bar: "安魂曲 I. 永远安息  Requiem I. Eternal Rest" (optional)
  titleSort: "Chinese Requiem",   // tree sort key (optional; defaults to title)
  pictureVersions: ["1: 基督教绘画", "2: 中国山水画"],  // tooltips of the Image set 1 | 2 buttons (optional)
  language: "zh",                 // language of the lyrics' "text"; the "zh" column gets 45% of the lyrics width
  translationLanguage: "en",      // language of the lyrics' "translation"
  // translationVersions: ["WEB", "KJV"],  // several translations: names of the Bible English ver
                                  // buttons for the lyrics' "translation" (the default), "translation2", ...;
                                  // one name just names the translation (optional; see Translation versions)
  year: 2004,                     // info pane: "title Op. 63 (2004)"
  opusNumber: "Op. 63",
  premiered: "Toronto, May 2004", // info pane: "Premiere: Toronto, May 2004"
  thumbnail: "work.jpg",          // shown when the work is selected, and for a movement without a picture of its own
                                  // (optional; defaults to the first movement's thumbnail)
  thumbnailTitle: "大秦景教流行中國碑 The Nestorian Stele (781)",  // the thumbnail's caption: title (optional)
  thumbnailPainter: "…",          // ... "by" painter or maker (optional)
  description: "…",               // info pane; "\n" starts a new line
  movements: [
    {
      id: "ch1",                  // unique within the work; used in the .timing.js "movement" field
      number: "I",
      title: "永远安息",
      titleTranslation: "Eternal Rest",  // top bar, after the original titles; translation column's heading (optional)
      subtitle: "诗篇116:7,9",     // lyrics heading, in [brackets] (optional)
      subtitleTranslation: "Psalm 116:7,9",  // translation column's heading (optional)
      voicing: "合唱",             // lyrics heading, second line (optional)
      voicingTranslation: "Chorus",          // translation column's heading (optional)
      audio: "Chapter1.mp3",      // or, for a movement that is a video, video: "Chapter1.mp4" instead (H.264 + AAC
                                  // in an MP4 plays in every browser); it is shown in the lyrics area; or, for a
                                  // text-only movement (no recording), neither, but timingFile: "Chapter1.timing.js",
                                  // its lyrics file (see Text only in Screen layout)
      thumbnail: "Chapter1.jpg",  // optional (defaults to the work's): leave it out when every movement has the same
      background: "Chapter1-bg.jpg",  // optional: the movement's picture (defaults to the thumbnail)
      backgroundTitle: "Jesus Preaching from a Boat on Lake Tiberias",  // the picture's caption: title (optional)
      backgroundPainter: "Xu Jihua 徐济华",  // ... "by" painter (optional)
      background2: "Chapter1-bg2.jpg",  // optional: image set 2 (either may be a list of files, tried in order
                                  // until one loads: see Pictures on this computer only)
      background2Title: "富春山居图 Dwelling in the Fuchun Mountains (detail)",  // image set 2's caption (optional)
      background2Painter: "Huang Gongwang 黄公望"
    }
  ]
});
```

### 4. Register a new artist in `app.js`

Add the artist's `artist.js` to `APP_DATA.artistFiles` at the top of [app.js](app.js). A new work only needs adding to
its artist's `workFiles`, and a new movement only to its work's `movements`.

```javascript
artistFiles: [
  "assets/AnlunHuang/artist.js",
  "assets/Handel/artist.js",
  "assets/Mahler/artist.js",
  "assets/Mozart/artist.js",
  "assets/<Artist>/artist.js"
],
```

### 5. Add the lyrics — `<mp3 name>.timing.js`

Create the file next to the MP3 with every line untimed, then
[record the timing](#flow-timing-the-lyrics):

```javascript
onePageMp3Timing({
  "format": "onepagemp3-lyrics-timing",
  "version": 1,
  "composer": "anlun-huang",
  "work": "chinese-requiem",
  "movement": "ch1",
  "audio": "Chapter1.mp3",
  "lines": [
    {"time":null,"text":"first line"},
    {"time":null,"text":"second line"}
  ]
});
```

`"audio"` is the MP3's name, relative to the `.timing.js` file beside it. It is for information only: the app finds
the `.timing.js` file from the movement's `audio` in `work.js` (or its `video`; a text-only movement names the file
itself with `timingFile`, and its `.timing.js` file has no `"audio"`).

> **The three ids must match exactly.** `"composer"`, `"work"` and `"movement"` must equal the `id` in `artist.js`,
> the `id` in `work.js` and the movement's `id`. If any of them differs, the app ignores the file, shows **no
> lyrics**, and logs only a console warning (`… is not the timing of …`).

### 6. Check

Reload the page. The new entries should appear in the tree. If something is missing, open the browser console. A file
that is missing or broken is skipped with a warning (`Cannot load …`, `… did not call onePageMp3Work(...)`, and so
on), and the rest of the app keeps working.

## Data files reference

| File | Wrapper call | Holds | Loaded |
|---|---|---|---|
| `assets/<Artist>/artist.js` | `onePageMp3Artist({...})` | Artist: id, name, nameSort, bio, linksLabel, links, thumbnail, thumbnailTitle, thumbnailPainter, workFiles | At startup, from `APP_DATA.artistFiles` |
| `assets/<Artist>/<Work>/work.js` | `onePageMp3Work({...})` | Work: id, title, titleSort, language, translationLanguage, translationVersions, year, opusNumber, premiered, thumbnail, thumbnailTitle, thumbnailPainter, description, linksLabel, links, movements (each with its `audio`, or its `video`, or, text only, its `timingFile`) | At startup, from the artist's `workFiles` |
| `<mp3 name>.timing.js` | `onePageMp3Timing({...})` | The movement's lyrics, one `{time, text, translation}` per line (`translation` optional) | When the movement is first selected |

Each file contains one call to a function that `app.js` defines, so it can be loaded with a `<script>` tag. This works
from `file://`, where `fetch` does not.

Precedence for times is: the browser recording (`localStorage` key `onepagemp3.timing:<artist id>/<work id>/<movement id>`),
then the `.timing.js` file, then even spacing. The lyrics **text** and **translations** always come from the `.timing.js` file.

## Project structure

```
index.html                 page markup only; the default page, with the visible Mute box, for listening
index1.html                same page with the audio always silent (the Mute box is hidden and locked)
common.css                 all styles; color variables at the top
app.js                     all behavior; APP_DATA.artistFiles at the top
assets/
  Bible/                   the Holy Bible, two artists: 66 books (works) in canonical order, 1,189 chapters
                           (movements), text only: no recordings and no pictures. Each verse is a line: the Chinese
                           Union Version (和合本, 1919; new punctuation, simplified script) with an English translation
                           (Bible English ver: WEB | KJV): the World English Bible Updated (American English), the
                           default, or the King James Version (1769 text). All three are from eBible.org's USFM files,
                           marked public domain
    OldTestament/          圣经旧约 Bible Old Testament (id old-testament) — 39 books, 929 chapters
      artist.js
      01-Genesis/ … 39-Malachi/
    NewTestament/          圣经新约 Bible New Testament (id new-testament) — 27 books, 260 chapters
      artist.js
      40-Matthew/ … 66-Revelation/
      (each book:)
        work.js            the book: one movement per chapter (Psalms: 第一篇 / Psalm 1, with 诗篇卷一–五 as subtitles)
        Chapter1..N.timing.js  one line per verse, untimed; a psalm's title is a line of its own; Song of Songs keeps
                           the CUV's speakers (〔新娘〕, and the WEB's: [Beloved]); a KJV verse the CUV gives only in a
                           footnote (e.g. Matthew 18:11) is shown as （有古卷加：…）, and a WEB verse it gives only in
                           a footnote as (TR adds …). All generated by scripts/bible/make-bible.py
  AnlunHuang/              黄安伦 — Chinese Requiem (安魂曲, Op. 63), 8 movements
    artist.js
    HuangAnlun.jpg         the artist's picture (portrait of the composer)
    ChineseRequiem/
      work.js
      work.jpg             the work's picture: the head of the Nestorian Stele (781), credited in backgrounds.md
      Chapter1..8.mp3      audio
      Chapter1..8.jpg      pictures
      Chapter1..8-bg.jpg   Image backgrounds, set 1: Christian art made in China, credited in backgrounds.md
      Chapter1..8-bg2.jpg  Image backgrounds, set 2: Chinese paintings (Song–Yuan), credited in backgrounds.md
      Chapter1..8.timing.js  lyrics + timing
      Lyrics.txt, *.pdf, *.md  source material and notes (not read by the app)
  Christmas/               圣诞歌曲 — Favorite Christmas Carols (圣诞颂歌精选), 22 carols in 12 movements: one per band
    artist.js              of the 1962 Voice of Firestone LP (Risë Stevens, Brian Sullivan, the Firestone Orchestra and
                           Chorus), from the Internet Archive. A collection, not a composer: it has no picture of its own
    FavoriteCarols/
      work.js
      work.jpg             the work's picture: Joseph Mohr's autograph of Silent Night (c. 1820), credited in backgrounds.md
      Chapter1..12.mp3     audio: 6 bands per side; bands I, IV, IX and XII are medleys of 3–4 carols. Vinyl hiss
                           reduced with scripts/denoise-audio-v2 (all but band II: see its README)
      Chapter1..12-bg.jpg  Image backgrounds: Nativity paintings and winter scenes, credited in backgrounds.md
      Chapter1..12.timing.js  lyrics: English as sung (one verse of O Come, All Ye Faithful in Latin) + Chinese
                           translation, a heading line per carol (title, authors, year); timed by forced alignment
                           of the lyrics to the recording (stable-ts), checked against Whisper transcripts
    FavoriteCarolsChinese/ 中文圣诞颂歌: 11 of those carols sung in Chinese, one movement per carol, from YouTube
      work.js              (9 from the Christmas CD of a set of Chinese hymn CDs, performers unknown, uploaded by
                           曾远山; 2 sung by the tenor Zhu Xiaoping, Ping Hymns). Each movement's video is in work.js
      work.jpg             the work's picture: Gentile da Fabriano's Adoration of the Magi (1423), credited in backgrounds.md
      Chapter1..11.mp3     audio, brought to −18 LUFS with a fixed gain
      Chapter3-bg.jpg      the background of 三博士 (Gentile, cropped); the others are ../FavoriteCarols/ChapterN-bg.jpg
      Chapter1..11.timing.js  lyrics: Chinese hymnal words as sung (from the videos' descriptions) + the English
                           words they translate; each start time is the median of four Whisper/stable-ts estimates
    local/                 git-ignored: songs kept on this computer only, because they are under copyright.
                           artist.js lists them; GitHub Pages has no local/ folder, so it skips them (the browser's
                           console shows a 404 for each work.js; that is expected)
      MostWonderfulTime/   It's the Most Wonderful Time of the Year (Pola and Wyle, 1963), sung by Andy Williams
                           (1963), from his official YouTube upload; one movement, no lyrics (the words are under
                           copyright), −18 LUFS
  Handel/                  亨德尔 — Messiah (弥赛亚, HWV 56), 9 movements: one per band of the 1966 Philips LP set
    artist.js              (Colin Davis, London Symphony Orchestra), from the Internet Archive
    Handel.jpg             the artist's picture (Thomas Hudson's 1749 portrait, public domain)
    Messiah/
      work.js
      work.jpg             the work's picture: Handel's autograph of the Hallelujah chorus, credited in backgrounds.md
      Chapter1..9.mp3      audio: Overture, then Nos. 1–52 in 8 tracks. LP hiss reduced; Chapter3, 4, 6, 7, 9
                           also declicked, with the crackling groove before and after the music silenced
                           (scripts/denoise-audio-v2)
      Chapter1..9-bg.jpg   Image backgrounds: paintings of each movement's text, credited in backgrounds.md
      Chapter1..9.timing.js  lyrics: English libretto as sung (repeats included) + 和合本 translation, a heading
                           line per number; timed from a Whisper transcription of the recording
    MessiahChinese/        弥赛亚（中文版）: the same oratorio sung in Chinese (performers unknown), from
      work.js              https://www.bilibili.com/video/BV1eb4y1h7Va/, in the same 9 chapters as Messiah/
      work.jpg             the work's picture: the end of the Hallelujah chorus in Handel's autograph,
                           credited in ../Messiah/backgrounds.md
      Chapter1..9.mp3      audio: Nos. 1–55 as numbered in the video (Sinfonia = No. 1, Amen = No. 55)
      Chapter1..9.timing.js  lyrics: Chinese as sung + English libretto, timed from the video's subtitles;
                           the backgrounds are Messiah/Chapter1..9-bg.jpg
  HuaguOpera/              花鼓戏 — Huagu opera. A genre, not a composer: it has no picture of its own
    artist.js
    LiuHaiKanQiao/         刘海砍樵（陈适宜、夏思娓）: the Changsha Huagu play, 3 movements cut from one live video (Hunan Huagu Opera
      work.js              Protection and Inheritance Center; Chen Shiyi, Xia Siwei; 8th Chinese Opera Culture Week,
                           Beijing, 2024), https://www.bilibili.com/video/BV1gTH2zDE5P/
      work.jpg             the work's picture: Liu Haichan (Yuan dynasty), credited in backgrounds.md
      Chapter1..3.mp3      audio: 砍樵, 相会, 比古调, cut at two pauses; one fixed gain to −18 LUFS for the whole video
      Chapter1..3-bg.jpg   Image backgrounds: a woodcutter, a wood-girl, the Cowherd and the Weaver Girl, credited
                           in backgrounds.md
      Chapter1..3.timing.js  lyrics: Changsha-dialect words and dialogue as in the video's burned-in subtitles (read
                           by OCR and checked by eye) + English translation, the speaker named when it changes;
                           timed from the subtitles
      local/               the source video (kept out of git by .gitignore)
    LiuHaiKanQiaoLiZuo/    刘海砍樵（李左、申云）: a longer version, 4 movements cut from a stage video of the Hunan
      work.js              Huagu Opera Theatre (adapted by Yin Hanguang; Li Zuo, Shen Yun; year unknown),
                           https://www.youtube.com/watch?v=f65xGgYl6r0
      Chapter1..4.mp3      audio: 砍樵, 相会, 追赶, 比古调, cut at three pauses; one fixed gain to −18 LUFS
      Chapter3-bg.jpg      the background of 追赶 (Chen Hongshou), credited in backgrounds.md; the others and
                           the work's picture are ../LiuHaiKanQiao's
      Chapter1..4.timing.js  lyrics: as in the video's burned-in subtitles (OCR, checked by eye) + English
                           translation, the speaker named when it changes; timed from the subtitles
      local/               the source video (kept out of git by .gitignore)
    DaNiaoShenYun/         打鸟（申云）: a 1:43 excerpt of the Shaoyang Huagu play 打鸟, Miss Mao's spring song sung by
      work.js              Shen Yun, https://www.bilibili.com/video/BV1baPDeZE86/ (the only recording of her in it found)
      work.jpg             the work's picture: Ju Lian's Peony and Butterflies, credited in backgrounds.md
      Chapter1.mp3         audio, brought to −18 LUFS with a fixed gain
      Chapter1-bg.jpg      Image background: Swallow on Flowering Peach Branch (Ming), credited in backgrounds.md
      Chapter1.timing.js   lyrics: as in the video's subtitles + English translation; timed from the subtitles
      local/               the source video (kept out of git by .gitignore)
  Mozart/                  莫扎特 — Requiem (安魂曲, K. 626), 6 movements: one per band of the 1971 Deutsche
    artist.js              Grammophon LP (Karl Böhm, Wiener Philharmoniker), from the Internet Archive
    Mozart.jpg             the artist's picture (Barbara Krafft's 1819 portrait, public domain)
    Requiem/
      work.js
      work.jpg             the work's picture: the first page of Mozart's autograph score, credited in backgrounds.md
      Chapter1..6.mp3      audio: Nos. 1–7 (side 1) in one track, then Nos. 8–12 one track each. LP hiss
                           reduced, clicks removed, groove before and after the music silenced
                           (scripts/denoise-audio-v2)
      Chapter1..6-bg.jpg   Image backgrounds: paintings of each movement's text, credited in backgrounds.md
      Chapter1..6.timing.js  lyrics: Latin text + Chinese translation, a heading line per number
    Symphony40/            example entry (its audio and lyrics are a placeholder copy of Chinese Requiem I)
  Sleeping/                Sleeping — quiet sounds to fall asleep to. A collection, not a composer: it has no picture of
    artist.js              its own
    OtoNoHi/               音の日 (Day of Sound, 6 December): 3 short videos posted on X under #音の日 in 2026 (a
      work.js              steam locomotive's firebox, rain by the sea, waves), numbered II–IV (I, V, VI and VII
                           were deleted on 2026-12-12); each source is linked in work.js and credited in the
                           description. Sound at its original level (−25 to −35 LUFS), not leveled
      Chapter2..4.mp4      the videos (no lyrics): 480p H.264 (at most 30 fps, CRF 33, picture faded in and out) +
                           the X download's AAC 128 kb/s audio as it is, 5.5 MB in all; tagged so scripts/level-loudness
                           leaves them alone
      Chapter2..4.jpg      a frame of each video, shown before playback; Chapter4.jpg is the work's picture too
    Watari/                波打ち際のちゃぷちゃぷ優しい水の音 (Water Lapping Gently at the Shore): water lapping at a rocky
      work.js              shore at Watari, Fukutsu, Fukuoka, sound only: the 10:30 recording that Sound Art of Nature's
                           1-hour video https://www.youtube.com/watch?v=WYhlpjZrIRw repeats; one movement
      Chapter1.mp3         audio: −33.9 LUFS, at its original level (no gain, limiter or fade), LAME 128 kb/s (10 MB)
      Chapter1.jpg         a frame of the video, the picture of both Watari works
    local/                 git-ignored: kept on this computer only; artist.js lists them, GitHub Pages skips them.
                           The leveled ("smooth") versions of the two works above, titled "（平滑）/(smooth)":
                           brought to −18 LUFS with a fixed gain, peaks limited to −1.5 dBFS, short fades in and out;
                           each lines up with its original at 0.00 ms and uses the original's pictures
      OtoNoHiSmooth/       音の日（平滑）: Chapter1..6.mp4 (the same 480p video, AAC 96 kb/s, 0.5 s fade in and 1 s
        work.js            fade out), Chapter7.mp3 (1.5 s fade out)
      WatariSmooth/        波打ち際のちゃぷちゃぷ優しい水の音（平滑）: Chapter1.mp3, −18.6 LUFS, 1.5 s fade out
        work.js
  Verdi/                   威尔第 — Requiem (安魂曲, Messa da Requiem), 8 movements: one per band of the 1961 RCA
    artist.js              Victor 2-LP set (Fritz Reiner, Wiener Philharmoniker), from the Internet Archive
    Verdi.jpg              the artist's picture (Giovanni Boldini's 1886 portrait, public domain)
    Requiem/
      work.js
      work.jpg             the work's picture: the title page of the first edition (1874), credited in backgrounds.md
      Chapter1..8.mp3      audio: Verdi's Nos. 1–7; No. 2 (Dies irae) is two bands, split before Rex tremendae.
                           Clicks removed, groove before and after the music silenced (scripts/denoise-audio-v2)
      Chapter1..8-bg.jpg   Image backgrounds: Signorelli's Orvieto frescoes (as in the LP's booklet) and other
                           paintings of each movement's text, credited in backgrounds.md
      Chapter1..8.timing.js  lyrics: Latin text + Chinese translation, a heading line per section
  Mahler/                  example entry that shows the layout for more artists
                           (its audio and lyrics are a placeholder copy of Chinese Requiem I)
workItems/                 work items: draft / todo / wip / completed / blocked / archived
CLAUDE.md, CLAUDE_engineering.md   instructions for the AI assistant
```

## Browser notes

- Use a current version of Chrome, Edge, Firefox or Safari.
- **Save** straight into a folder, and **Export to MP3 folders**, need the File System Access API (Chrome or Edge).
  Other browsers download the files instead.
- Browser recordings are stored **per browser and per origin**. A recording made with the page opened as `file://`
  is not visible at `http://localhost:…`, and the other way round. It is also not visible in another browser. Save or
  Export a recording to keep it.
- Some browsers block audio until you interact with the page. If playback does not start on its own, click ▶.

## Development workflow

Tasks are tracked as Markdown work items under `workItems/` (`draft` → `todo` → `wip` → `completed`, plus `blocked` and
`archived`). See [CLAUDE_engineering.md](CLAUDE_engineering.md) for the conventions.
