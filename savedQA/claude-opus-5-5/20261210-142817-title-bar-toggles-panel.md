# Title bar toggles its panel

## Ask

Make clicking / tapping on the title bar of the 3 collapsible panels act the same way as on the arrow

## Answer

Clicking or tapping anywhere on a panel's title bar now does what its arrow does. This covers SONGS, VIEW OPTIONS
and INFO, and also LYRICS TIMING, the fourth panel, which is shown only on a computer.

- `app.js`: one click handler on each title bar (`#tree-header`, `#timing-header`, `#view-header`, `#info-header`).
  When the click is not on the arrow button, it calls the button's `click()`, so the panel, the arrow, the
  button's title and the URL parameter all change as they do for the arrow. A click on the arrow itself goes only
  to the arrow's own handler, so the panel doesn't toggle twice.
- `common.css`: the title bars get a pointer cursor and `user-select: none`, so a double click or long press doesn't
  select the title text.

Tested in Chrome: clicking SONGS, LYRICS TIMING and VIEW OPTIONS toggled each panel and its URL parameter. Clicking
the arrow still toggled once. Clicking the empty part of the collapsed INFO bar opened it.

The title bar ends at its panel's edge padding. A click in the thin padding strip above or below the title in the
LYRICS TIMING, VIEW OPTIONS and INFO panels does nothing, as before.

## Ask

When one panel is open, collapse all other

## Answer

Opening a panel now collapses the other three: SONGS, LYRICS TIMING, VIEW OPTIONS and INFO. This works with the
arrow or the title bar. Closing a panel leaves the others alone, so all four can be collapsed.

- `app.js`: the four arrow click handlers are now one loop over a `PANELS` list. The list holds each panel's title
  bar, arrow button and open/close function. When a click opens a panel, the loop first collapses the others with
  their own functions, so their arrows, button titles and URL parameters update too. The title-bar handler from the
  previous ask is in the same loop.
- Page load is unchanged: each panel starts as its URL parameter says. By default that is SONGS and INFO open. After
  any panel is opened, the URL keeps only one open.
- INFO, under the lyrics, is part of the group too, so on a computer opening SONGS also collapses INFO.

Tested in Chrome, starting from the default page (SONGS and INFO open). Opening each panel with its title bar or its
arrow left only that panel open, and the URL matched. Closing the open panel left all four collapsed.

## Ask

In the songs panel, when a node is open, collapse all other open siblings

## Answer

Opening a folder in the SONGS tree now collapses its open siblings. Opening an artist collapses the other open
artists, and opening a work collapses the artist's other open works, so each level has at most one folder open.

- `app.js`: a new `collapseOpenSiblings(folderEl, headerEl)` runs when an artist or work row's click opens its
  folder. It removes `open` from the folder's siblings, then calls `headerEl.scrollIntoView({ block: 'nearest' })`.
  Collapsing a long folder above the clicked one moves the clicked row up, sometimes out of the tree's view, and the
  scroll brings it back. If the row is already visible, nothing scrolls.
- Folders inside a collapsed artist keep their state. Reopening the artist shows its last-opened work again.
- Closing a folder changes nothing else. Opening the selected song's path on page load is unchanged.

Tested in Chrome. Opening a second work under Christmas collapsed the first. Opening Handel collapsed Christmas, and
reopening Christmas showed Favorite Christmas Carols open again. To test the scroll, I opened Christmas, scrolled
Verdi's row to the top and opened Verdi. Christmas collapsed and Verdi's row stayed in view.
