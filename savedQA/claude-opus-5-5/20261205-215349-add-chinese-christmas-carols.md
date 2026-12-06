# Add the Chinese version of the same Christmas songs, with English lyrics

## Ask

> Now add the Chinese version of same Christmas songs, with English lyrics

## Answer

Added a second work under **Christmas 圣诞歌曲**: **中文圣诞颂歌 (Christmas Carols in Chinese)**, in
`assets/Christmas/FavoriteCarolsChinese/`. It has 11 movements, one per carol, sung in Mandarin. Each line shows the
Chinese words beside the English words they translate, and all lines are timed. It follows the pattern of
`Handel/MessiahChinese` next to `Handel/Messiah`.

### Which carols, and why only 11 of the 22

| # | Chinese | English | Recording |
|---|---|---|---|
| I | 普世欢腾 | Joy to the World | CD07-01 |
| II | 马槽歌 | Away in a Manger | Ping Hymns |
| III | 三博士 | We Three Kings | CD07-05 |
| IV | 新生王歌 | Hark! the Herald Angels Sing | CD07-06 |
| V | 这位奇妙婴孩是谁 | What Child Is This? | CD07-04 |
| VI | 齐来崇拜歌 | O Come, All Ye Faithful | CD07-02 |
| VII | 小伯利恒 | O Little Town of Bethlehem | CD07-10 |
| VIII | 啊！圣善夜！ | O Holy Night | Ping Hymns |
| IX | 夜半歌声 | It Came Upon the Midnight Clear | CD07-09 |
| X | 圣诞佳音歌 | The First Noel | CD07-11 |
| XI | 平安夜 | Silent Night | CD07-12 |

These are the carols of the English work that have an established Chinese hymnal translation. The others are not
included:
- A Virgin Unspotted, The Friendly Beasts, Here We Come A-Wassailing, Good King Wenceslas, Up on the House-Top and
  Jolly Old Saint Nicholas have no common Chinese version.
- Jingle Bells, We Wish You a Merry Christmas, O Christmas Tree, Deck the Hall and God Rest You Merry exist as
  Chinese songs, but the words vary from one version to another, and I found no recording from the same sources.

### Sources

- **CD07** ("Christmas") of a set of Chinese hymn CDs, uploaded to YouTube in 2019 by 曾远山, who is the uploader,
  not the performer. The performers are unknown, as for MessiahChinese. Each video's description gives the full
  lyrics, which are the usual Chinese hymnal translations (平安夜 is 刘廷芳's 1933 translation).
  Channel: https://www.youtube.com/channel/UCSPtfey_b_lt0uuNqOywA9w
- **Ping Hymns (小平心歌)**: the tenor Zhu Xiaoping (朱小平), for 马槽歌 (2025, with Kaleb Brasee, piano) and
  啊！圣善夜！ (2023). The lyrics are from the video descriptions, converted to simplified Chinese.
- Each movement's video URL is in its `description` in `work.js`.
- The audio was brought to −18 LUFS with a fixed gain (the downloads were 3–6 dB louder than the other works) and
  encoded as MP3 (VBR, 44.1 kHz).

### Lyrics

- The Chinese text is the verses as sung. Every recording sings all the verses in its description, checked with
  Whisper large-v3 transcriptions. Two typos from the descriptions were corrected in 平安夜 (天君 → 天军,
  圣荣 → 圣容).
- The English column has the original English line that each Chinese line translates, including verses the English
  LP does not sing (e.g. verses 2–3 of O Little Town, verse 3 of Silent Night). Where the Chinese swaps two lines
  (O Holy Night, verse 2), the English follows the Chinese order.
- Each carol starts with a heading line giving its authors and years, as in the English work.

### Timing

Forced alignment of the Chinese lyrics with stable-ts (Whisper large-v3, Chinese) gave a first set of times. Two song
openings collapsed onto the introduction, so those were re-aligned on short clips. Checking by transcribing a 4-second clip at each line does
not work in Chinese: Whisper hallucinates stock phrases ("字幕君", "请订阅"). So each line's start time is the **median
of four estimates**:
1. the large-v3 alignment;
2. a medium alignment;
3. the free large-v3 transcript (matching the line's first 2 syllables, by pinyin);
4. a large-v3 transcript prompted with the song's lyrics (first 3 syllables, by pinyin).

Most lines agreed within about 1.5 s. 13 lines moved by 1–3 s. Expect the Chinese times to be less exact than the
English ones; lines that start on a held note may be about a second off.

### Pictures

Each movement reuses the English work's background for the same carol (`../FavoriteCarols/ChapterN-bg.jpg`). The
exception is 三博士, which got Gentile da Fabriano's *Adoration of the Magi* (1423, Uffizi). The same painting,
uncropped, is the work's picture `work.jpg`. Credits are in `backgrounds.md`.

### Files

- `assets/Christmas/FavoriteCarolsChinese/`: `work.js`, `work.jpg`, `Chapter1..11.mp3`, `Chapter1..11.timing.js`,
  `Chapter3-bg.jpg`, `backgrounds.md`, `work.txt`, `work.pdf` (about 41 MB)
- `assets/Christmas/artist.js`: `FavoriteCarolsChinese/work.js` added to `workFiles`
- `README.md`: the new folder in **Project structure**

### Notes

- **Copyright:** the recordings are copyrighted YouTube uploads, as the bilibili source of MessiahChinese is. Some
  of the Chinese hymn translations may still be under copyright, for example in the US until 95 years after
  publication (普天颂赞, 1936). Decide before publishing.
- Tested in headless Chrome from `file://`: the tree shows both works under Christmas, 平安夜 at 1:48 highlights
  忽然看见了天上光华, the backgrounds load from `../FavoriteCarols`, and there are no console errors.
