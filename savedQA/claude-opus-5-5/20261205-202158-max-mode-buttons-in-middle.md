# Max lyrics mode: play / pause and Sync in the middle

## Ask

In max lyrics mode, put the play/pause and sync buttons in the middle, after movement title and movement title
translation.

## Answer

Before: in maximized mode the top bar showed the titles (in the bilingual view, each over its lyrics column; on a
phone, original at the left end and translation at the right end), then play / pause, Sync and restore at the far
right.

Changed (CSS only, `common.css`, maximized section):

- `#song-nav` becomes a 5-column grid in maximized mode: `1fr | titles | play/pause | Sync | 1fr`. The empty first
  column and restore's column share the leftover room, so the titles + the two buttons form one group centered in
  the bar; restore stays at the right end.
- `#now-playing` becomes a flex row in maximized mode: the movement title and its translation side by side (2em
  apart), each cut with an ellipsis when they don't fit; the buttons follow right after the translation (or the
  original title when shown alone).
- Normal (non-maximized) layout is unchanged.

Trade-off: in maximized mode the titles are no longer aligned over their two lyrics columns (bilingual view) — they
sit together in the middle, as asked.

Checked in Chrome: desktop 1000px (with long titles: both cut, buttons stay right after them), phone landscape
844×390 and portrait 390×844 (group centered), and the normal layout (unchanged).

README "Maximized lyrics" section updated to describe the buttons.

## Ask

Sorry, I was wrong on the new location of the two buttons, they should still be after movement title, but should be
before song title translation.

## Answer

New order in the maximized top bar: **work + movement title · ▶ · ⊕ · title translation**, still centered as one
group, restore at the right end.

- `#now-playing` is `display: contents` in maximized mode, so its two spans (`#np-original`, `#np-translation`) become
  cells of the `#song-nav` grid themselves and the buttons can sit between them:
  `1fr | original | play/pause | Sync | translation | 1fr` (restore in the last column).
- Every cell is placed with `grid-area: 1 / <column>` (row 1 too): placed by column alone, the buttons — which come
  after both title spans in the page — wrapped to a second row.
- Without a title translation shown (`#np-translation[hidden]`), its column is left out, so the group stays centered.
- Long titles: the two titles share the room, each cut with an ellipsis; the buttons stay between them.

Checked in Chrome: desktop 1400px and 1000px (long titles, hidden translation), phone portrait 390×844 (centered),
and the normal layout (unchanged). README updated.

## Ask

Let the two buttons sit closer, but add space at the left of play/pause button, and right side of sync button.

## Answer

In maximized mode the bar's grid `column-gap` is now 0 and the spaces are margins:

- play/pause ↔ Sync: 4px (was 12px on a computer, 6px on a phone).
- movement title ↔ play/pause and Sync ↔ title translation: `--np-btn-space: clamp(14px, 2.5vw, 28px)`, so 28px on a
  computer and 14px on a phone in portrait (was 12px / 6px).
- No title translation shown: Sync's right margin is 0, so the group stays centered.
- restore keeps 12px from the translation (`margin-left`), for long titles.

Checked in Chrome: 1400px desktop (28 / 4 / 28 px, centered, also with the translation hidden) and 390×844 phone
portrait (14 / 4 / 14 px, long titles cut, one row).
