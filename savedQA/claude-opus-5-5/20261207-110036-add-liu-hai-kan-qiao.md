# Add 刘海砍樵 (Huagu opera) from Bilibili

## Ask 1

Add https://www.bilibili.com/en/video/BV1gTH2zDE5P/ (with share-tracking parameters)

## Ask 2 (sent while the work was in progress)

Save the video locally

## Answer

Added the video as a new artist and work: **花鼓戏 Huagu Opera → 刘海砍樵 (Liu Hai Chops Firewood)**, in three movements.

**Source.** 长沙花鼓戏《刘海砍樵》, Hunan Huagu Opera Protection and Inheritance Center; Liu Hai: Chen Shiyi 陈适宜,
Hu Xiuying: Xia Siwei 夏思娓. Recorded live at the 8th Chinese Opera Culture Week (Beijing, 2024) and uploaded by
岁月如梭方正 on 9 September 2025. 25:46 long.

**Video saved locally.** `assets/HuaguOpera/LiuHaiKanQiao/local/LiuHaiKanQiao-BV1gTH2zDE5P.mp4` (720p H.264 + AAC,
204 MB). `.gitignore` already excludes `assets/**/local/`, so it is not committed.

**Download.** yt-dlp got HTTP 567 from the Akamai mirror (`upos-hz-mirrorakam.akamaized.net`), and curl got 403. The same
signed URL works on `upos-sz-mirrorcos.bilivideo.com` with `Referer: https://www.bilibili.com/`.

**Audio.** One fixed gain of −2.2 dB for the whole video (−15.8 → −18.0 LUFS, peak −2.2 dBTP). It is cut into three MP3s at
quiet points:

| Movement | Video time | Content |
|---|---|---|
| I 砍樵 Chopping Firewood | 0:00–10:51.8 | Liu Hai's entrance aria, then a 7-minute instrumental dance (Hu Xiuying secretly helps him) |
| II 相会 The Meeting | 10:51.8–21:57.0 | Hu Xiuying waits; she stops Liu Hai; they exchange names; her proposal; his three conditions |
| III 比古调 Bi Gu Diao | 21:57.0–25:45.7 | the famous duet comparing themselves to the Cowherd and the Weaver Girl |

**Lyrics.** The video has burned-in subtitles. I cropped the subtitle strip at 4 frames/s, OCR'd it with macOS Vision
(zh-Hans), grouped the frames into 168 timed lines, and checked every line against the subtitle images (fixing OCR
errors such as 芋候 → 等候). Speakers (刘海： / 胡秀英： / 合：) are marked when they change. They follow the dialogue
logic, cross-checked against voice pitch for the spoken lines (Hu ≈ 380 Hz, Liu ≈ 280–330 Hz). Every line has an
English translation. Times come from the subtitle start times, which match pauses in the audio to within about 0.5 s.

**Pictures** (public domain / CC0, from Wikimedia Commons; see `backgrounds.md`):
- work.jpg: *Liu Haichan* (Yuan dynasty, Cleveland Museum of Art)
- I: Chen Ruyan, *The Woodcutter of Luofu* (1366)
- II: Wu Youru, *Qiaoqing* (樵青, the Wood-Girl, 1892)
- III: Tang Peihua, *The Cowherd and the Weaver Girl* (Qing fan painting)

**Files.** New: `assets/HuaguOpera/artist.js`, `assets/HuaguOpera/LiuHaiKanQiao/{work.js, Chapter1..3.mp3,
Chapter1..3.timing.js, Chapter1..3-bg.jpg, work.jpg, backgrounds.md, work.txt, work.pdf}`. Edited: `app.js`
(artistFiles) and `README.md` (project structure).

**Checked** in headless Chrome over a local http-server: all three movements load and play, the right line is
highlighted (e.g. III at 3:04 → 胡秀英：刘海哥你是我的夫), the pictures and captions show, and the only console errors
are for a missing favicon. Nothing was committed.

**Note on rights.** The recording is a 2024 performance uploaded by a third party, so publishing its audio on GitHub Pages
is the user's call. The play's words are traditional.

## Ask 3

Chopping firewood should be Cutting firewoods

## Answer

Changed movement I's English title to **Cutting Firewoods** in `work.js` (its `titleTranslation` and the list of parts in
`descriptionTranslation`), and regenerated `work.txt` and `work.pdf`. The work's English title, "Liu Hai Chops Firewood",
was left as it is. In standard English "firewood" is uncountable, so "Cutting Firewood" is the usual form.

## Ask 4

Also change "Liu Hai Chops Firewood"

## Answer

Changed the work's English title (`titleTranslation` in `work.js`) to **Liu Hai Cuts Firewoods**, to match movement I's
"Cutting Firewoods", and regenerated `work.txt` and `work.pdf`.

## Ask 5

Also add https://www.youtube.com/watch?v=f65xGgYl6r0&t=14s

## Answer

Added a second work under 花鼓戏 Huagu Opera: **刘海砍樵（李左、申云）** (Liu Hai Cuts Firewoods (Li Zuo, Shen Yun)), with
four movements, in `assets/HuaguOpera/LiuHaiKanQiaoLiZuo/`.

**Source.** A stage video titled 刘海砍樵 片段, adapted from the Huagu play and performed and provided by the Hunan
Huagu Opera Theatre (year unknown). Adapted and directed by 银汉光; music by 左希宾 and 张国辉; drum 任果明; lead
fiddle 卜再庭; Liu Hai 李左, Hu Xiuying 申云; video director 吴继成. Uploaded by 飞龙（弘扬戏曲文化） on 1 March 2020.
It runs 27:49 and has the same burned-in subtitles. This version is longer than the first: Liu Hai pretends to agree so he
can get away, Hu Xiuying chases him, and they meet again before the three conditions.

**Video saved locally** at `LiuHaiKanQiaoLiZuo/local/LiuHaiKanQiao-f65xGgYl6r0.mp4` (480p, 176 MB, git-ignored).

| Movement | Video time |
|---|---|
| I 砍樵 Cutting Firewoods | 0:00–6:51.25 |
| II 相会 The Meeting | 6:51.25–16:05.0 |
| III 追赶 The Chase | 16:05.0–23:57.0 |
| IV 比古调 Bi Gu Diao | 23:57.0–27:48.6 |

- **Audio:** the source is −8 LUFS with peaks over full scale. One fixed gain of −10 dB brings it to about −18 LUFS.
- **Lyrics:** read by OCR as before, and all 219 lines checked by eye. The subtitles move up after about 16:00, so the
  crop band was made taller. Two typos in the subtitles are corrected (胡九苇 → 胡九尾, 一言即出 → 一言既出).
- **Speakers:** marked by dialogue logic plus voice pitch. In this recording Liu Hai's voice reaches about 390 Hz, so
  pitch settles only the low lines (under 300 Hz, Liu) and the clearly high ones.
- **Pictures:** reuses the first work's thumbnail and its backgrounds for I, II and IV. III has a new picture: Chen
  Hongshou's *Travelers in an Autumn Landscape* (CC0, Cleveland).

**Correction to the first work.** In `LiuHaiKanQiao/Chapter2.timing.js`, 好，带路咯，走咯！ is now Hu Xiuying's line.
Its pitch is 410–516 Hz, far above anything Liu Hai says there.

Checked in headless Chrome: all four movements play and highlight the right line.

## Ask 6

Rename to match

## Answer

Renamed the first work to **刘海砍樵（陈适宜、夏思娓）** (Liu Hai Cuts Firewoods (Chen Shiyi, Xia Siwei)) in
`LiuHaiKanQiao/work.js` (title, titleTranslation, titleSort), so it matches 刘海砍樵（李左、申云）. It still sorts
first in the tree. Regenerated its `work.txt` and `work.pdf` and updated the README's project structure.

## Ask 7

add 《打鸟》申云演毛姑娘

(and, sent while the work was in progress: "also video locally")

## Answer

**Search.** The only recording online with 申云 as 毛姑娘 is a 1:43 excerpt on Bilibili:
https://www.bilibili.com/video/BV1baPDeZE86/, uploaded 2025-02-03 by 手摘桂蕊待向少年抛. Its description says little
footage of her in this play exists and that she was never satisfied with this one. The full-length videos found all
have other casts:

- 唐钟璧, with 张建军 and 钟宜淳: YouTube NYqXOInYkAw, also on Bilibili as BV13x411Q7J4
- 李湘玲, with 赵伟雄, 邵东花鼓戏剧团: BV1Ar4y1w7Mq
- 邓倩, with 张秋荣, 邵阳, 2017: BV16A411H7Un

**Added** the 申云 excerpt as a new work under 花鼓戏 Huagu Opera: **打鸟（申云）** (Bird Hunting (Shen Yun)), with one
movement, 到春来（选段） (Spring Has Come (excerpt)), in `assets/HuaguOpera/DaNiaoShenYun/`.

- **Lyrics:** 17 lines read from the pink subtitles by OCR, including the cues （燕叫声） and （枪声）, each checked by eye
  and translated into English. The final call 三毛箭！ is Miss Mao's: she waves to him as he enters.
- **Audio:** the source is −5 LUFS with peaks over full scale. A fixed −13 dB gives −18 LUFS, with a 0.3 s fade at the
  end because the clip stops mid-scene.
- **Pictures** (public domain, from Commons):
  - background: *Swallow on Flowering Peach Branch* (Ming, Cleveland, CC0)
  - work picture: Ju Lian's *Peony and Butterflies*
- **Video saved locally** at `DaNiaoShenYun/local/DaNiao-BV1baPDeZE86.mp4` (720p, 7 MB), git-ignored.
- **Other files:** `artist.js` (workFiles), `README.md`, `work.txt` and `work.pdf`.
- **Checked** in headless Chrome: at 1:27 the line 你为何一去不归？ is highlighted.

## Ask 8

save video lcally

## Answer

The 申云 excerpt was already saved at `assets/HuaguOpera/DaNiaoShenYun/local/DaNiao-BV1baPDeZE86.mp4`. The full-length
打鸟 found while searching (唐钟璧, 张建军, 钟宜淳; YouTube NYqXOInYkAw; 480p, 41 min) is now also saved, at
`assets/HuaguOpera/local/DaNiao-TangZhongbi-NYqXOInYkAw.mp4`. Both are git-ignored.
