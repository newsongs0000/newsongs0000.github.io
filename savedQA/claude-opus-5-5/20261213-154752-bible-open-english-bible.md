# Add the Open English Bible to assets/Bible

## Ask

Add a new English translation version of for assets/bible from https://openenglishbible.org/

## Answer

Added the Open English Bible (OEB) as a second English translation beside the King James Version, with a
**Version: KJV | OEB** button row in VIEW OPTIONS.

### Source

- openenglishbible.org, release 2025.6 (Dec 2025), US spelling, USFM:
  https://openenglishbible.org/oeb/2025.6/OEB-2025.6-US.usfm.zip
- License: CC0 (public domain).
- It is not complete yet: it has 44 of the 66 books. That is all 27 New Testament books plus Genesis, Joshua, Ruth,
  Esther, Psalms and Hosea–Malachi. The other 22 Old Testament books stay KJV only.

### Data (scripts/bible/make-bible.py, regenerated assets/Bible)

- New command line: `make-bible.py <CUV dir> <KJV dir> <OEB dir> [<output dir>]`. The script finds the OEB's files
  by their `\id` line.
- Each line of an OEB book now has `"translation2"` (the OEB verse) next to `"translation"` (KJV). Those books'
  `work.js` have `translationVersions: ["KJV", "OEB"]`.
- Verified that the CUV and KJV text of all 1,189 chapters is unchanged: the old script's output matched the
  committed files byte for byte, and the new output is the same apart from `translation2`. Every line of the 44 books
  has an OEB verse, and no OEB verse is left without a line.
- How the OEB text is handled:
  - `\nd Lord\nd*` becomes LORD (and `\nd God\nd*` becomes GOD), as in the KJV.
  - `\em` is kept as plain text.
  - Lines with no marker, and lines that start with `\wj`, continue the current verse.
  - Text that follows a section heading belongs to the verse before it (Gen 22:19, Hag 1:15, Luke 23:56,
    1 Tim 6:2).
  - Verses the OEB gives only as a footnote are shown as "21 (Some later manuscripts add: …)".
  - Mark's shorter ending ("Another appendix", after 16:20) is left out with a note, because neither the KJV nor the
    CUV has it.
- assets/Bible grew from about 11 MB to about 13 MB.

### App (app.js, index.html, index1.html, common.css)

- New TRANSLATION VERSIONS section, with a Version row of buttons labelled from `translationVersions`.
- The row is shown only for a work that has two translations, and only while Translation is shown.
- The choice is kept in the `translation` URL parameter (1 or 2, default 1). Switching keeps the highlighted line.
- When saving, the timing files keep `translation2`.
- Tested in Chrome on desktop and on an emulated phone, on index.html and index1.html:
  - John 3 and Psalm 23 switch between KJV and OEB.
  - In Exodus (which has no OEB) the row is hidden and the KJV is shown.
  - Handel's Messiah has no Version row.
  - With only the original shown, the row is hidden.
  - On the phone the buttons show no sticky hover.

### Docs

- README.md, scripts/README.md and the artist.js bio (Chinese and English) are updated.

---

## Ask

Make OEb English translation default; Change the label of bible english version selection from "Version" to "Bible
English ver"

## Answer

The OEB is now the default English. The selector is labelled **Bible English ver: OEB | KJV**.

- **Data:** in the 44 OEB books, `"translation"` now holds the OEB and `"translation2"` holds the KJV, and the books'
  `work.js` have `translationVersions: ["OEB", "KJV"]`. The default, version 1 (no URL parameter), is therefore the
  OEB, and `translation=2` shows the KJV. The 22 books the OEB doesn't have yet keep the KJV as `"translation"` and
  have no selector.
  - Changed in make-bible.py: `line(text, kjv, oeb)` puts the OEB first when the book has it.
  - Regenerated assets/Bible. Checked that it differs from the previous output only by the swap: 14,006 lines
    swapped and 17,143 lines unchanged.
- **Label:** changed from "Version:" to "Bible English ver:" in index.html and index1.html, and the aria-label to
  "Bible English version". The comments in app.js, README.md, scripts/README.md and the artist.js bio are updated to
  match.
- **Tested in Chrome:**
  - John 3 opens in the OEB. KJV switches to it and adds `translation=2` to the URL, and OEB switches back.
  - Exodus shows the KJV with no selector.
  - On a 360 px phone the longer label fits on one row.

---

## Ask

Add the link to the English version bible in the informatiom panel of bible

## Answer

The info pane now shows **English: OEB ↗ KJV ↗** under the titles whenever the Bible, one of its books or one of its
chapters is selected. Each link opens in a new tab, and its tooltip gives the full name and URL:

- OEB: https://openenglishbible.org/
- KJV: https://ebible.org/find/details.php?id=eng-kjv2006 (eBible.org's page for the edition the KJV text comes from)

Changes:

- **Data:** two new optional fields, `links: [{ text, title, url }]` and `linksLabel`, in artist.js or work.js. A
  work's own links take the place of its artist's. The Bible's artist.js has `linksLabel: "English:"` and the two
  links.
- **App:** `updateInfoLinks` in app.js; `<div id="info-links">` under the titles in index.html and index1.html;
  styling in common.css (gold links on one line with ↗, hidden when empty).
- **Docs:** README.md updated (the info pane, the artist.js example and the file table).

At first each link had its own line, but on a desktop the second line didn't fit in the 100 px info pane, so they
were put on one line with short names.

Tested in Chrome:

- John 3 and the Bible's own page show the links.
- Handel's Messiah shows no links row.
- On a desktop the line fits the pane without scrolling.
- On a 360 px phone the info pane is only 64 px tall, so the links line is partly clipped, like the description next
  to it. Scrolling the pane shows it.

---

## Ask

In bible information panel, indicate which English is the selected translation, and the other is available

## Answer

The Bible's info pane now tags each English version and follows the Bible English ver choice right away:

- In a book with both versions: **English: OEB ↗ (selected) KJV ↗ (available)**. After picking KJV:
  **OEB ↗ (available) KJV ↗ (selected)**.
- In one of the 22 books the OEB doesn't have yet: **OEB ↗ (not in this book) KJV ↗ (selected)**.
- On the Bible's own page, the current choice is shown.

Changes:

- **Data:** each link in artist.js has a `version` ("OEB" or "KJV") that matches the books' `translationVersions`.
  make-bible.py now gives the 22 KJV-only books `translationVersions: ["KJV"]`, a single name, so they still get no
  selector. Regenerating changed only those 22 work.js files.
- **App:**
  - `updateInfoLinks(composer, work)` adds the state after each link and is called again from
    `setTranslationVersion`. Each state has a tooltip.
  - In CSS, each link stays together with its state. "(selected)" is a little brighter.
  - On phones the links line is capped at 180 px, so it wraps and the description keeps its room.
- **Docs:** README.md (the info pane, Translation versions, and the work.js and artist.js examples), scripts/README.md
  and the TRANSLATION VERSIONS comment in app.js.

Tested in Chrome:

- John 3 switches back and forth between OEB and KJV.
- Going from Genesis 50 to Exodus 1 with Next, and back with Prev, keeps the KJV choice, and Exodus shows
  "(not in this book)".
- On the Bible's own page the states follow the choice.
- On a 360 px phone the links line wraps onto 2 lines within the left column.

---

## Ask

Make songs panel collapsed by default

## Answer

The SONGS panel now starts collapsed to its title bar. Its arrow (or a click on the title bar) opens it.

- **app.js:** the default for the `songs` URL parameter is now `collapsed`, and the panel opens at startup only with
  `songs=open`. When you open it, `songs=open` is written to the URL; when you close it, the parameter is removed.
  Updated the comments, including the PANELS one, which said SONGS and INFO both start open.
- **index.html and index1.html:** the panel's HTML now starts collapsed (`class="collapsed"`,
  `aria-expanded="false"`, title "Show songs"), as VIEW OPTIONS already did. This avoids a flash of the open tree
  while the page loads.
- **README.md:** now says the panel is collapsed by default.

Tested in Chrome:

- A plain URL loads with the panel collapsed and no `songs` parameter.
- The arrow opens it, writes `songs=open` and highlights the selected chapter. It also collapses the INFO pane, as
  usual: one panel open at a time.
- Closing it removes `songs=open` again.
- `?songs=open` opens it on load.
- On a 360 px phone SONGS shows as just its title bar above VIEW OPTIONS.

---

## Ask

do not automatically select a song when user opens the index.html

## Answer

Opening `index.html` (or index1.html) with no `movement`, `work` or `artist` in the URL now selects nothing:

- No audio is loaded, no tree folder is opened, and the URL stays plain.
- The title bar says "Select a song to begin".
- The lyrics area says "Open SONGS and select a song, or press ▶ to play the first one."
- The info pane shows its "Select a song…" text.

So that the buttons aren't dead on this empty start:

- ▶ or Space plays the first song in the tree (the first Christmas carols medley).
- **Next** selects that song without playing it.
- **Prev** is disabled.

Links that name a song, work or artist open it as before.

Changes:

- **app.js:** `selectInitialItem` no longer falls back to the first movement. `playSelection` and `navNeighbors`
  handle nothing being selected by using `firstTreeMovement()`.
- **index.html and index1.html:** new start texts.
- **README.md:** the tree description, the `movement` parameter's default, and the `serve` note.

Tested in Chrome, each from a plain URL:

- The start screen shows nothing selected and no sound.
- Next selects the first carols medley and doesn't play it.
- ▶ plays it.
- Opening SONGS and choosing 圣经 Holy Bible, then 诗篇 23, works as before. The only console error is the missing
  favicon, as before.

---

## Ask

In bible info panel, List english versions in to separated line, indent two spaces like:
English:
  OEB -> (selected);
  KJV -> (available)

## Answer

The Bible's info pane now lists the English versions one per line:

```text
English:
  OEB ↗ (selected);
  KJV ↗ (available)
```

- I read "->" as the ↗ link arrow already shown after each name.
- The label is on its own line. Each version is on its own line, indented two characters (2ch), with ";" after every
  version but the last.
- In books the OEB doesn't have: "OEB ↗ (not in this book);" then "KJV ↗ (selected)".

Placement:

- Three lines don't fit under the titles in the ~100 px desktop info pane, so on wider screens the list is now its
  own column between the titles and the description. `#info-links` moved out of `#info-left` in index.html and
  index1.html.
- On phones it is a full-width row after the titles and the description (`flex-wrap` plus `order`), so the
  description keeps its width. The pane scrolls to the list.

Also updated the comments in app.js, artist.js and common.css, and README.md (the info pane, now with the example
block).

Tested in Chrome:

- In John 3 on desktop the three lines fit without scrolling, and switching to KJV swaps the states.
- On a 360 px phone, Exodus 20 keeps the titles and description side by side, and the list is on the row below.

---

## Ask

Put the English version list right below the label "圣经 Holy Bible" to save vertical space

## Answer

On phones and narrow windows (the smartphone layout, 700 px wide or less), the English list now sits right below
"圣经 Holy Bible" and above the book's name. Before, it was a row under the description. Since the description is
taller than the left column, the list now adds no height: the info pane's scroll height went from about 220 px to
165 px.

On wider screens, three more lines under the label would not fit the 100 px info pane. The left column would need
91–99 px in a 75 px space, and the book's name would drop out of view. So there the list stays beside the titles,
which uses no vertical space.

How it works:

- `#info-links` moved back into `#info-left`, right after `#info-composer`, in index.html and index1.html.
- On wider screens `#info-left` is a small grid: the titles in column 1, the list in column 2 spanning the rows. An
  extra `1fr` row takes the list's extra height so the titles stay together.
- In the phone layout `#info-left` is a plain block, so the list follows the label.
- Comments in app.js and common.css and the info pane text in README.md are updated.

Tested in Chrome:

- Desktop, John 3: the book name is right under "圣经 Holy Bible", the list is beside them, and nothing scrolls.
- Desktop, Handel's Messiah (no links): laid out as before.
- 360 px phone, Exodus 20: "English:" is right under "圣经 Holy Bible", and the description stays beside the left
  column.

---

## Ask

Make the open/collapse of the info panel independ of other collapsible panels

## Answer

The INFO pane now opens and collapses independently of the other panels.

- SONGS, LYRICS TIMING and VIEW OPTIONS (the left pane) still allow one open at a time: opening one collapses the
  other two.
- Opening or collapsing INFO doesn't touch them, and opening one of them no longer collapses INFO.

How it works:

- **app.js:** each entry in `PANELS` has a `group` ('left' for the three left-pane panels, 'info' for INFO).
  Opening a panel now collapses only the other panels in its group. Updated the comment above it.
- **README.md:** new "One panel at a time" item under the VIEW OPTIONS panel.
- The automatic collapse of INFO on a phone in landscape is unchanged.

Tested in Chrome on John 3, step by step:

1. Open SONGS: INFO stays open.
2. Open VIEW OPTIONS: SONGS closes, INFO stays open.
3. Collapse INFO, then open it again: VIEW OPTIONS stays open both times.
4. Open LYRICS TIMING: VIEW OPTIONS closes, INFO stays open.
5. Click INFO's title bar: INFO collapses, LYRICS TIMING stays open.

The URL parameters followed each change.

---

## Ask

Add bible English translation version https://ebible.org/find/show.php?id=engwebu and make it the default English
translation

## Answer

Added the World English Bible Updated (WEB) as the default English, for all 66 books.

- **Source:** eBible.org's USFM, `engwebu_usfm.zip`.
- **License:** public domain ("World English Bible" is a trademark: a changed text may not use the name; we only strip
  markup).
- **Language:** American English, with "LORD"/"GOD" for God's name.

The Bible English ver buttons are now **WEB | OEB | KJV** in the 44 OEB books and **WEB | KJV** in the other 22.

### Picking a version by name

The app used to pick a version by its position (`translation=1|2`). With three versions in some books and two in
others, position 2 would mean OEB in John but KJV in Exodus, so versions are now picked by name:

- The URL parameter is `translation=oeb` or `translation=kjv`. With no parameter, each book shows its first version,
  the WEB.
- A book without the version picked shows the WEB. With OEB picked, Exodus shows the WEB and John the OEB again.
- The info pane says "OEB ↗ (not in this book);".
- Picking WEB removes the parameter.

### Data (make-bible.py, regenerated assets/Bible: 13 MB → 18 MB)

- New command line: `make-bible.py <CUV> <KJV> <OEB> <WEB> [<out>]`.
- Lines have `translation` (WEB), `translation2` (OEB, or KJV in non-OEB books) and `translation3` (KJV), and
  `translationVersions` lists them in that order.
- How the WEB's USFM is handled:
  - Cross references (`\x`), the chapter label (`\cl`) and footnote markers (`\fqa`) are removed; book names (`\bk`)
    are kept as plain text.
  - `\li1`, `\pi1` and `\mi` continue the current verse.
  - Song of Songs speakers are shown in brackets: "[Beloved]".
  - The Psalm 119 stanza letters, which the WEB marks as titles (`\d`), are left out, as the KJV's are.
  - Romans: the WEB's 14:24–26 (the doxology) is moved to 16:25–27, where the CUV and the KJV have it.
  - As in the KJV, the WEB has no 3 John 1:15 or Revelation 12:18.
- **Checked:**
  - The CUV, OEB and KJV text of all 31,149 lines is unchanged.
  - The WEB matches eBible's plain-text edition (`engwebu_vpl.zip`) in all 30,788 verses, apart from the psalm
    titles (their own line), the speakers, the Romans move, and one space before "Selah" in Psalm 68:32.

### App (app.js, index.html, index1.html)

- Lyrics keep any `translationN` fields, and timing Save/Export writes them back.
- `translationChoice` (a name) replaces the old 1/2 version. The buttons are built from each book's list. The info
  pane lists every version and marks the selected one.

### Other files

- artist.js: a WEB link first (https://ebible.org/find/show.php?id=engwebu), and the bio updated.
- README.md and scripts/README.md updated.

### Tested in Chrome

- John 3 switches between WEB, OEB and KJV, and the URL and info pane follow.
- Exodus with OEB picked shows the WEB, and back in John the OEB.
- A reload with `translation=kjv` shows the KJV.
- On the Bible's own page the states follow the choice.
- In the Song of Songs the 4-line list fits the desktop info pane.
- index1.html shows Romans 16:25–27 in the OEB, with no console errors.

---

## Ask

Delete OEB english translation of bible

## Answer

The Open English Bible is removed. Every book of the Bible now has **Bible English ver: WEB | KJV**: the World English
Bible Updated (the default) and the King James Version.

- **Data:** regenerated assets/Bible (18 MB → 16 MB). Every line has `translation` (WEB) and `translation2` (KJV), and
  every work.js has `translationVersions: ["WEB", "KJV"]`. Checked that the CUV, WEB and KJV text of all 31,149 lines
  is unchanged and that no `translation3` is left.
- **make-bible.py:**
  - The OEB input is gone; the command is now `make-bible.py <CUV> <KJV> <WEB> [<out>]`.
  - Removed the code only the OEB needed: \nd Lord → LORD, `\em`, lines with no marker or starting with `\wj`,
    the "Another appendix" (shorter ending of Mark) handling, the `\s`/`\rem`/`\ms` skips, the extra paragraph
    markers, and finding files by `\id`.
  - Kept what the WEB uses: footnote-only verses, cross reference removal, the Psalm 119 letters, Song of Songs
    speakers, and the Romans move.
  - The slimmer parser runs on the CUV, KJV and WEB without errors, and the output text is the same as before.
- **artist.js:** the OEB link and the OEB part of the bio are removed.
- **App:** no logic change, since versions are picked by name and the buttons come from each book's list. Updated
  comments in app.js, index.html, index1.html and common.css.
- **Docs:** README.md and scripts/README.md, which keeps one history note that the OEB was added and then removed.

Tested in Chrome on John 3:

- An old `translation=oeb` link shows the WEB, with WEB | KJV and "WEB (selected); KJV (available)".
- KJV and WEB switch, and the URL follows.
- No console errors.

---

## Ask

Devide bible into two artists: Bible Old Testiment and Bible New Testiment

## Answer

The Bible is now two artists:

| Artist | Id | Folder | Books | Chapters |
|---|---|---|---|---|
| 圣经旧约 Bible Old Testament | `old-testament` | assets/Bible/OldTestament/ | 39 (Genesis–Malachi) | 929 |
| 圣经新约 Bible New Testament | `new-testament` | assets/Bible/NewTestament/ | 27 (Matthew–Revelation) | 260 |

- In SONGS they sit where the Bible was, Old before New (nameSort "2Holy Bible 1 …" and "2Holy Bible 2 …").
- Prev/Next still crosses from Malachi 4 to Matthew 1.
- Repeat Artist now repeats one testament.

Changes:

- **Folders:** moved the 66 book folders with `git mv`, so git sees 1,255 renames (use a renameLimit of 3000 or more to
  see them). The old assets/Bible/artist.js became OldTestament/artist.js, and NewTestament/artist.js is new; each
  has its own bio, the English links and its own workFiles. The moves are staged by `git mv`; nothing is committed.
- **make-bible.py:** a new `TESTAMENTS` list replaces `ARTIST_ID`. It writes each book into `<Testament>/<NN-Book>`
  with the testament's id as each chapter file's `"composer"`, and prints workFiles for each testament. Regenerated:
  only the `"composer"` line of each chapter file changed (929 old-testament, 260 new-testament); all text and every
  work.js are the same.
- **app.js:** `APP_DATA.artistFiles` lists both artist.js files.
- **README.md and scripts/README.md:** the new layout, ids and example URL (`movement=old-testament/psalms/ch23`).

Tested in Chrome: SONGS shows both artists, Malachi 4 ↔ Matthew 1 by Next/Prev with the URL and info pane following,
and the New Testament artist page shows its books, bio and English links, with no console errors.

Note: links that use the old id (`movement=bible/john/ch3`) no longer open a chapter; the page starts with nothing
selected.

---

## Ask

For songs that do not have audio or video, hide the play control panel

## Answer

For a movement with no audio or video (every Bible chapter), the play control panel at the top of the right pane is
now hidden, and the Prev/Next bar and the lyrics move up into its place. The same applies when a work or artist with
only such movements is selected (a Bible book, or a testament), so the panel doesn't flicker as you go from a book to
its chapters.

The panel also held ⌖ (sync) and ⤢ (maximize), which are still useful for reading. These now appear in the Prev/Next
bar after Next, the way the maximized layout already shows its own buttons there. Maximized, a text-only chapter shows
only ⌖ and ⟲ restore, without ▶.

Changes:

- **app.js:**
  - `selectionIsTextOnly()` and `updatePlaybackControls()` toggle a `text-only` class on `#app`. They are called in
    loadMovement, loadWork and loadArtist.
  - Max is wired to both buttons, ⤢ in the playback panel and the new one in the bar.
  - Updated the TEXT-ONLY MOVEMENTS, Max and Sync comments.
- **index.html and index1.html:** a new `#btn-maximize-nav` in the bar. index1.html has no sync buttons, so there it
  shows only ⤢.
- **common.css:**
  - `#app.text-only` hides `#playback-controls` and sets the right pane's rows to `auto 1fr auto`; on a phone, the
    app grid loses the panel's row.
  - Shows ⌖ and ⤢ in the bar, small on phones like Prev/Next.
  - Maximized, hides ▶ and moves ⌖ to sit after the title.
- **README.md:** the playback panel, Text only, and Maximized lyrics.

Tested in Chrome:

- Desktop, John 3: no panel, Next ⌖ ⤢ at the top.
- ⌖ brings the highlighted verse back.
- ⤢ maximizes with ⌖ and restore only, and restore and Esc work.
- A Bible book page and testament page: no panel.
- A Christmas song and the Christmas artist page: the panel is back.
- 360 px phone, Psalm 23: rows correct and the buttons fit.
- index1.html: ⤢ only, no errors.
