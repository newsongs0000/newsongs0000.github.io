# Repo size vs. GitHub limits

## Ask

how big is the total size, does it exceed github's size limit?

## Answer

No hard limit is exceeded, but two soft limits are close or already passed.

| What | Size | GitHub limit | Status |
|---|---|---|---|
| Largest single file (`assets/Mozart/Requiem/Chapter1.mp3`) | 42.5 MB | 50 MB warning, 100 MB hard block | OK |
| Published site (464 tracked files, mostly MP3s) | ~936 MiB (~0.98 GB) | Pages site max 1 GB | **Almost at the cap** |
| Repo on GitHub, including history (from the GitHub API) | 1.71 GB | Under 1 GB recommended, under 5 GB strongly recommended | Over the soft recommendation |
| Local `.git` | 1.8 GB (1.23 GiB pack + 621 MiB loose objects) | Local only | n/a |

Tracked assets by artist: Handel 349 MB, Sleeping 148, Verdi 114, HuangAnlun 107, Christmas 89, Mozart 85, HuaguOpera 44.
Git-ignored `local/` folders (175 MB) are not counted in any of these.

Notes:

- The Pages 1 GB cap is the one that will bite. Only ~20–65 MB of room is left, depending on whether GitHub
  counts a GB as 10^9 or 2^30 bytes. Adding about one more work will go over it.
- History grows the repo every time an MP3 is replaced or renamed, because git keeps the old copies too, even after
  the file is removed from the working tree.
- No service worker precaches the songs (MP3s are fetched on demand), so the 100 GB/month soft bandwidth limit
  is not a near-term concern.
- Options when the 1 GB cap is reached: lower the MP3 bitrate (e.g. re-encode at 96–128 kbps mono for the long
  choral works), move audio to GitHub Releases or another host / CDN and load it by URL, or split the site across
  a second Pages repo.

## Ask

delete /Users/weiping/repoMy/songswords99.github.io/assets/Sleeping/ForestStream

## Answer

Deleted `assets/Sleeping/ForestStream` (114 MB: Chapter1..4.mp3, Chapter1.jpg, work.js). No other work used its files.

Also updated the files that referred to it:

- `assets/Sleeping/artist.js`: removed `"ForestStream/work.js"` from `workFiles` so the app doesn't try to load a
  missing file. Sleeping now has OtoNoHi and Watari.
- `README.md`: removed the ForestStream entry and the ForestStreamSmooth entry under `local/`, and changed "three
  works above" to "two works above".
- `scripts/README.md`: removed ForestStream from the list of folders tagged `original, not leveled`.

The published site goes from ~936 MiB to ~822 MiB once this is committed and pushed (not committed yet).
It doesn't shrink the GitHub repo (1.71 GB), because the MP3s stay in git history. Only rewriting history would
remove them (e.g. `git filter-repo` plus a force push).

The README's `assets/Sleeping/local/` section describes OtoNoHiSmooth and WatariSmooth, but there is no
`assets/Sleeping/local/` folder on disk. That section was already out of date and was left as it is.

## Ask

Delete the movements by id: ch1, ch5, ch6, ch7

## Answer

Seven works have movements with all four ids, so I asked which one. The answer was Sleeping / 音の日 (OtoNoHi).

Deleted from `assets/Sleeping/OtoNoHi`:

- ch1, I 電車交差点: Chapter1.mp4, Chapter1.jpg
- ch5, V 三重県御浜町: Chapter5.mp4, Chapter5.jpg
- ch6, VI 七里御浜の海2025: Chapter6.mp4, Chapter6.jpg
- ch7, VII 七里御浜の波の音: Chapter7.mp3, Chapter7.jpg

That is ~19 MB in all. Kept ch2 (II), ch3 (III) and ch4 (IV), with their numbers unchanged.

Other changes:

- `work.js`: removed the four movement entries and VII's comment block. Changed the work picture from
  Chapter6.jpg (deleted) to Chapter4.jpg, the waves on the pebble beach at Mihama. Rewrote both descriptions for 3
  videos (−25 to −35 LUFS), and named the sources rather than giving movement numbers so the text still holds after
  renumbering. Updated the header comments.
- `assets/Sleeping/artist.js`: updated the comment about which picture the artist shows.
- `README.md`: updated the OtoNoHi entry.

Checked: `work.js` loads. Every file it references exists, and every file left in the folder is referenced.
`app.js` has nothing hard-coded for these movements. A copy of the original `work.js` is in the session scratchpad.

## Ask

compact repo size, hoping it could be under github's limit

## Answer

Of the 1.79 GB of file data in git, 803 MiB was files the site still uses. The other ~985 MiB was old versions
kept only in history: 973 MiB of it MP3/MP4s, the rest text. The two extra branches were already merged into main,
and there were no pull requests. You chose "Strip old versions".

Done:

1. Committed today's deletions (ForestStream, 音の日 I/V/VI/VII) and the doc updates.
2. Made a full bare mirror backup before the rewrite:
   `/Users/weiping/repoMy/songswords99.github.io-backup-20261212.git` (1.8 GB). The check passed and it has all
   1788 MiB of file data.
3. Ran `uvx git-filter-repo --strip-blobs-with-ids`, removing only the 94 old MP3/MP4 versions (973 MiB). Old
   text, PDF and JPG versions were kept, and so were all 119 commits. The current tree is identical (same tree ID
   before and after), the integrity check is clean, and the git-ignored `local/` files are untouched.
   Local `.git`: 1.8 GB → 801 MB.
4. Force-pushed main, chinese-requiem-image-sets and saveManualTimingOfHandelMessiahEnglish. The push only went
   through because the GitHub branches were still at the commits in the backup.

Notes:

- GitHub printed "Bypassed rule violations for refs/heads/main: Cannot force-push to this branch / Changes must be
  made through a pull request". Main has rules against force pushes, and your account is allowed to bypass them.
- GitHub still reports 1.71 GB right after the push. The old data is no longer referenced but stays on GitHub's
  servers until GitHub runs its own garbage collection. If the size doesn't drop to ~0.8 GB, GitHub Support can run
  it.
- Every commit ID changed. Old IDs cited in files now resolve only in the backup: `4a0bb5e` in
  `scripts/denoise-audio-v2/README.md` (the original Bilibili MP3s of MessiahChinese) and `2692356` in
  `assets/Sleeping/OtoNoHi/work.js`. Use `git --git-dir=<backup> show <sha>:<path>`.
- Any other clone of the repo must be re-cloned. Pushing from an old clone would bring the old history back.
