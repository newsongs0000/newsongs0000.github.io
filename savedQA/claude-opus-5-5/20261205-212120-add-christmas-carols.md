# Add the most popular Christmas songs with Chinese translation

## Ask

> Add most popular Christmas songs with Chinese translation

## Answer

Added a new artist, **Christmas 圣诞歌曲**, with one work, **Favorite Christmas Carols 圣诞颂歌精选**: 22 carols in
12 movements, with English lyrics (one verse in Latin) and a Chinese translation of every line, all timed.

### Source

- **Recording:** *Favorite Christmas Carols from the Voice of Firestone* (FTP Records MLP 7005, 1962): Risë Stevens,
  mezzo-soprano; Brian Sullivan, tenor; the Firestone Orchestra and Chorus. Its 12 bands cover nearly all of the
  best-known public-domain carols. The per-track MP3s come from the Internet Archive
  (https://archive.org/details/lp_favorite-christmas-carols-from-the-voice-o_ris-stevens-brian-sullivan-the-firestone-o),
  as for the Verdi, Mozart and Handel LPs. They are used as they are (−17 to −19 LUFS, like the other works).
- **Why only traditional carols:** the lyrics of modern Christmas songs (White Christmas, Rudolph, Let It Snow,
  All I Want for Christmas Is You, …) are still under copyright, so their full lyrics can't be published. Every
  song here has public-domain words. The newest are The Friendly Beasts (Robert Davis, published 1919–1920) and the
  anonymous English words of O Christmas Tree.

### Movements (one per LP band)

| # | Carols | Singers |
|---|---|---|
| I | Joy to the World · Away in a Manger · We Three Kings · Hark! the Herald Angels Sing | Chorus |
| II | What Child Is This? | Risë Stevens |
| III | O Come, All Ye Faithful (verse 1 again in Latin, Adeste fideles) | Brian Sullivan |
| IV | A Virgin Unspotted · God Rest You Merry, Gentlemen · Deck the Hall | Chorus |
| V | O Little Town of Bethlehem | Brian Sullivan |
| VI | O Holy Night | Risë Stevens |
| VII | It Came Upon the Midnight Clear | Brian Sullivan |
| VIII | The Friendly Beasts | Risë Stevens |
| IX | Here We Come A-Wassailing · Good King Wenceslas · O Christmas Tree | Chorus |
| X | The First Noel | Brian Sullivan |
| XI | Silent Night | Risë Stevens |
| XII | Jingle Bells · Up on the House-Top · Jolly Old Saint Nicholas · We Wish You a Merry Christmas | Chorus |

Each carol starts with a heading line (title, authors and years, e.g. "Silent Night · Joseph Mohr, 1816; music:
Franz Xaver Gruber, 1818; …"), so a click on it jumps to that carol within a medley.

### Lyrics and translation

- The lyrics are the verses **as sung on this record**, not every verse of each hymn. Example: Joy to the World
  has verses 1 and 4; What Child Is This? goes from the end of verse 1 to the second half of verse 3 (the first half is
  instrumental); the Deck the Hall text mixes verses 2 and 3. Which verses are sung was found with Whisper
  transcriptions (medium and large-v3) of every band, with clip probes for unclear passages.
- The Chinese translations are new, line-by-line translations written for this work. The titles use the
  usual Chinese names (普世欢腾, 平安夜, 齐来崇拜, 铃儿响叮当, …). Established Chinese hymnal versions were not used:
  they are singable paraphrases that don't line up with the English lines, and some are still under copyright.

### Timing

- Forced alignment of each band's lyrics to the recording with stable-ts (on the Whisper medium model), then
  re-alignment of short clips where it collapsed (e.g. Away in a Manger, the A Virgin Unspotted refrain, verse 4 of
  O Little Town, the Jingle Bells refrain) and corrections from Whisper word timestamps.
- Check: every line start was transcribed as a 4-second clip and compared with the line's first words. The
  mismatches were Whisper mishearing short choir and Latin clips (phonetic echoes of the right words), apart from two
  starts that were 1–2 s late; those two were fixed.

### Pictures (all public domain, from Wikimedia Commons; credited in `backgrounds.md`)

Botticelli's *Mystical Nativity*, Honthorst's and Murillo's *Adoration of the Shepherds*, the Portinari Altarpiece,
Bruegel's *Census at Bethlehem* and *Hunters in the Snow*, Geertgen's *Nativity at Night*, Flinck's *Angels
Announcing the Birth of Christ to the Shepherds*, Barocci's *Nativity*, Burne-Jones's *Star of Bethlehem*,
Correggio's *Holy Night*, and the N. Currier lithograph *The Road, Winter* (1853) for Jingle Bells. The work's picture
is Joseph Mohr's autograph of Silent Night (c. 1820).

### Files

- `assets/Christmas/artist.js`
- `assets/Christmas/FavoriteCarols/`: `work.js`, `work.jpg`, `Chapter1..12.mp3`, `Chapter1..12-bg.jpg`,
  `Chapter1..12.timing.js`, `backgrounds.md`, `work.txt`, `work.pdf` (from `scripts/make-work-txt.js` and
  `scripts/make-work-pdf.js`), about 46 MB in total
- `app.js`: `assets/Christmas/artist.js` added to `APP_DATA.artistFiles` (first, so Prev / Next reach it first)
- `README.md`: the new folder in **Project structure**

### Notes

- Because the tree is sorted by `nameSort`, "Christmas" is now the first artist, so `index.html` without a
  `movement` parameter opens Christmas I instead of Handel's Messiah.
- Tested in headless Chrome from `file://`: the tree, the bilingual lyrics, Auto highlighting during playback (e.g. 1:17 in
  band XII highlights "Don't you tell a single soul…"), the Image background with its caption, and no console errors.
