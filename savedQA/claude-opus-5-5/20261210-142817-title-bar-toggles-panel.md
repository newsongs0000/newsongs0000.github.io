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
