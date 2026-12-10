/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "oto-no-hi",
  title: "音の日",
  titleTranslation: "Day of Sound",
  titleSort: "Oto no Hi",
  language: "ja",
  translationLanguage: "en",
  year: 2026,
  thumbnail: "Chapter6.jpg",  // shown when the work is selected: a frame of No. VI
  thumbnailTitle: "七里御浜の海2025",
  thumbnailPainter: "@enjoydorone",
  description: "12月6日是日本的“音の日”（声音之日）：1877年的这一天，爱迪生用他发明的留声机录下并放出了声音。日本音频协会（日本オーディオ協会）于1994年定下这个纪念日。\n2026年的音の日，许多人在X（推特）上以 #音の日 为标签分享自己喜欢的声音。这里从中挑选了六段短视频：夜里的道口、蒸汽机车炉膛里的火、雨中的海边和驶过的电车、海浪，没有响亮的声音和清楚的谈话，以便入睡。最后一段（VII）是较长的七里御浜海浪声（14分50秒，只有声音），取自YouTube上的一段视频；第IV、V、VI段也是七里御浜的海。\n视频缩小为480p，画面首尾有短暂的淡入淡出；声音保持原样，与下载的相同，没有调整音量，所以各段的音量相差很大（−15至−37 LUFS），II和VI很轻，播放时请调高音量。视频的版权属于各自的发布者。\n来源：X（推特），2026年12月6日。I はこなん行き @642cassi；II 真岡鐵道 @mokarailway1988；III 笠島海水浴場 @kasashimamozoku；IV–V 三重県御浜町 @MihamaTown_Mie；VI Enjoydrone @enjoydorone（各段的链接见work.js）。VII：HealingJapanTV（癒しの国 日本.TV），2022年5月9日上传至YouTube，https://www.youtube.com/watch?v=MT5s2uuXI-w（原视频3小时13分，是同一段14分50秒的影像重复13遍，这里只取一遍）",
  descriptionTranslation: "6 December is Japan's Day of Sound (音の日): on that day in 1877 Edison recorded and played back sound with the phonograph he had invented. The Japan Audio Society set the day in 1994.\nOn the Day of Sound 2026, many people shared the sounds they love on X (Twitter) under the hashtag #音の日. Six of those short videos were picked here: a railway crossing at night, the fire in a steam locomotive's firebox, rain by the sea with a passing train, and waves, with no loud sounds or clear conversation, to fall asleep to. The last movement (VII) is a longer recording of the waves at Shichiri-Mihama (14 min 50 s, sound only), from a video on YouTube; Nos. IV, V and VI are the sea at Shichiri-Mihama too.\nThe videos are scaled down to 480p, the picture fading in and out briefly; the sound is as downloaded, at its original level, so the movements differ a lot in loudness (−15 to −37 LUFS): II and VI are very soft, so turn the volume up for them. The videos belong to those who posted them.\nSource: X (Twitter), 6 December 2026. I @642cassi; II Mooka Railway @mokarailway1988; III Kasashima Beach @kasashimamozoku; IV–V Mihama Town, Mie @MihamaTown_Mie; VI Enjoydrone @enjoydorone (each movement's post is linked in work.js). VII: HealingJapanTV (Healing Japan TV), uploaded to YouTube on 9 May 2022, https://www.youtube.com/watch?v=MT5s2uuXI-w (the video is 3 h 13 min: the same 14 min 50 s of film played 13 times; it is here once)",
  // One movement per post, each a video (see VIDEO in app.js), then VII, an MP3 (see its comment); no lyrics.
  // Numbered I–VII in the user's order; each movement's files are named after its number (ChapterN).
  // Original level, as asked: each ChapterN.mp4 is the 480p video of the leveled one (../local/OtoNoHiSmooth, on this
  // computer only), copied as it is (scaled to 480 px on its short side, at most 30 fps, H.264 CRF 33, 0.5 s fade in
  // and 1 s fade out of the picture), muxed with the audio stream of the X download copied as it is (AAC 128 kb/s, no
  // gain, limiter or fade): I −15.3, II −35.2, III −24.9, IV −26.0, V −28.9, VI −37.4 LUFS. Each lines up with the
  // leveled one at 0.00 ms (cross-correlation). Tagged level_loudness "original, not leveled", so
  // scripts/level-loudness leaves them as they are. (The 480p files first committed, in 2692356, are not the
  // original level: their sound was already brought to −23 LUFS and limited.) ChapterN.jpg is a frame of the source
  // video. The posting times are in Japan time.
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "電車交差点",
      titleTranslation: "Railway Crossing",
      voicing: "はこなん行き",
      voicingTranslation: "@642cassi",
      description: "@642cassi, 2026-12-06 19:41 https://x.com/642cassi/status/2129526587779612912",
      video: "Chapter1.mp4",
      thumbnail: "Chapter1.jpg",
      thumbnailTitle: "電車交差点",
      thumbnailPainter: "@642cassi"
    },
    {
      id: "ch2",
      number: "II",
      title: "真岡鐵道SLの釜の中",
      titleTranslation: "Inside the Firebox of the Mooka Railway's Steam Locomotive",
      voicing: "真岡鐵道",
      voicingTranslation: "Mooka Railway",
      description: "@mokarailway1988, 2026-12-06 17:57: ﾊﾟﾁﾊﾟﾁ…ﾊﾟﾁﾊﾟﾁ…🔥 (SLの釜の中です) #C1266 https://x.com/mokarailway1988/status/2129500573615677911",
      video: "Chapter2.mp4",
      thumbnail: "Chapter2.jpg",
      thumbnailTitle: "真岡鐵道SLの釜の中",
      thumbnailPainter: "@mokarailway1988"
    },
    {
      id: "ch3",
      number: "III",
      title: "笠島海水浴場電車雨が降り",
      titleTranslation: "Kasashima Beach: a Train in the Rain",
      voicing: "笠島海水浴場",
      voicingTranslation: "Kasashima Beach",
      description: "@kasashimamozoku, 2026-12-06 06:19: 12月6日 雨が降り続きます☔️ https://x.com/kasashimamozoku/status/2129324904042618932",
      video: "Chapter3.mp4",
      thumbnail: "Chapter3.jpg",
      thumbnailTitle: "笠島海水浴場電車雨が降り",
      thumbnailPainter: "@kasashimamozoku"
    },
    {
      id: "ch4",
      number: "IV",
      title: "三重県御浜町",
      titleTranslation: "Mihama, Mie Prefecture",
      voicing: "三重県御浜町",
      voicingTranslation: "Mihama Town, Mie",
      description: "@MihamaTown_Mie, 2026-12-06 07:30: 聞いてください。きっと、聞いたことのない波の音が聞こえます👂 https://x.com/MihamaTown_Mie/status/2129342556332839366",
      video: "Chapter4.mp4",
      thumbnail: "Chapter4.jpg",
      thumbnailTitle: "三重県御浜町",
      thumbnailPainter: "@MihamaTown_Mie"
    },
    {
      id: "ch5",
      number: "V",
      title: "三重県御浜町",
      titleTranslation: "Mihama, Mie Prefecture",
      voicing: "三重県御浜町",
      voicingTranslation: "Mihama Town, Mie",
      description: "@MihamaTown_Mie, 2026-12-06 20:30: 最後にもう一つ波音の動画を... https://x.com/MihamaTown_Mie/status/2129538927896006730",
      video: "Chapter5.mp4",
      thumbnail: "Chapter5.jpg",
      thumbnailTitle: "三重県御浜町",
      thumbnailPainter: "@MihamaTown_Mie"
    },
    {
      id: "ch6",
      number: "VI",
      title: "七里御浜の海2025",
      titleTranslation: "The Sea at Shichiri-Mihama, 2025",
      voicing: "Enjoydrone",
      voicingTranslation: "Enjoydrone",
      description: "@enjoydorone, 2026-12-06 22:18: 去年のちょうど今頃の七里御浜の海。 https://x.com/enjoydorone/status/2129566031148662984",
      video: "Chapter6.mp4",
      thumbnail: "Chapter6.jpg",
      thumbnailTitle: "七里御浜の海2025",
      thumbnailPainter: "@enjoydorone"
    },
    // Not from #音の日: HealingJapanTV's 3-hour video of the waves at Shichiri-Mihama, which plays the same 14:50 of
    // film 13 times (the 2nd cycle starts at 890.06 s, the others every 889.92 s after it; they match the first by
    // cross-correlation, r 0.92–0.98; only the first has subtitles, the sound is the same). Chapter7.mp3 is
    // 0:00–14:50.06, the first cycle: waves only (no music or voice: its tonality is that of the waves throughout).
    // Cut from the YouTube Opus audio (251) and encoded (LAME 128 kb/s, 14 MB) with no gain, limiter or fade:
    // −15.4 LUFS, sample peak −2.2 dBFS; the video's own 3 s fade in is there, and it stops abruptly at the end (the
    // cycles cross-fade there). Tagged level_loudness "original, not leveled". Chapter7.jpg is a 1280×720 frame of
    // its sunrise, without subtitles. At 14:50 it plays once even while repeating (see REPEAT_MIN_SECONDS in app.js)
    {
      id: "ch7",
      number: "VII",
      title: "七里御浜の波の音",
      titleTranslation: "The Sound of Waves at Shichiri-Mihama",
      voicing: "HealingJapanTV",
      voicingTranslation: "HealingJapanTV",
      description: "YouTube, HealingJapanTV, 2022-05-09: 【波の音】三重県 世界遺産・七里御浜（自然音でリラックスする3時間） https://www.youtube.com/watch?v=MT5s2uuXI-w (0:00–14:50, the first of its 13 cycles)",
      audio: "Chapter7.mp3",
      thumbnail: "Chapter7.jpg",
      thumbnailTitle: "七里御浜の朝日",
      thumbnailPainter: "HealingJapanTV"
    }
  ]
});
