/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "oto-no-hi",
  title: "音の日",
  titleTranslation: "Day of Sound",
  titleSort: "Oto no Hi",
  language: "ja",
  translationLanguage: "en",
  year: 2026,
  thumbnail: "Chapter4.jpg",  // shown when the work is selected: a frame of No. IV
  thumbnailTitle: "三重県御浜町",
  thumbnailPainter: "@MihamaTown_Mie",
  description: "12月6日是日本的“音の日”（声音之日）：1877年的这一天，爱迪生用他发明的留声机录下并放出了声音。日本音频协会（日本オーディオ協会）于1994年定下这个纪念日。\n2026年的音の日，许多人在X（推特）上以 #音の日 为标签分享自己喜欢的声音。这里从中挑选了三段短视频：蒸汽机车炉膛里的火、雨中的海边和驶过的电车、七里御浜的海浪，没有响亮的声音和清楚的谈话，以便入睡。\n视频缩小为480p，画面首尾有短暂的淡入淡出；声音保持原样，与下载的相同，没有调整音量，所以各段的音量相差较大（−25至−35 LUFS），蒸汽机车炉膛那段很轻，播放时请调高音量。视频的版权属于各自的发布者。\n来源：X（推特），2026年12月6日。真岡鐵道 @mokarailway1988；笠島海水浴場 @kasashimamozoku；三重県御浜町 @MihamaTown_Mie（各段的链接见work.js）。",
  descriptionTranslation: "6 December is Japan's Day of Sound (音の日): on that day in 1877 Edison recorded and played back sound with the phonograph he had invented. The Japan Audio Society set the day in 1994.\nOn the Day of Sound 2026, many people shared the sounds they love on X (Twitter) under the hashtag #音の日. Three of those short videos were picked here: the fire in a steam locomotive's firebox, rain by the sea with a passing train, and the waves at Shichiri-Mihama, with no loud sounds or clear conversation, to fall asleep to.\nThe videos are scaled down to 480p, the picture fading in and out briefly; the sound is as downloaded, at its original level, so the movements differ in loudness (−25 to −35 LUFS): the firebox is very soft, so turn the volume up for it. The videos belong to those who posted them.\nSource: X (Twitter), 6 December 2026. Mooka Railway @mokarailway1988; Kasashima Beach @kasashimamozoku; Mihama Town, Mie @MihamaTown_Mie (each movement's post is linked in work.js).",
  // One movement per post, each a video (see VIDEO in app.js); no lyrics.
  // Numbered in the user's order; each movement's files are named after its number (ChapterN). Movements I, V, VI
  // and VII (ch1, ch5, ch6, ch7) were deleted on 2026-12-12, with their files; the rest keep their numbers.
  // Original level, as asked: each ChapterN.mp4 is the 480p video of the leveled one (../local/OtoNoHiSmooth, on this
  // computer only), copied as it is (scaled to 480 px on its short side, at most 30 fps, H.264 CRF 33, 0.5 s fade in
  // and 1 s fade out of the picture), muxed with the audio stream of the X download copied as it is (AAC 128 kb/s, no
  // gain, limiter or fade): II −35.2, III −24.9, IV −26.0 LUFS. Each lines up with the
  // leveled one at 0.00 ms (cross-correlation). Tagged level_loudness "original, not leveled", so
  // scripts/level-loudness leaves them as they are. (The 480p files first committed, in 2692356, are not the
  // original level: their sound was already brought to −23 LUFS and limited.) ChapterN.jpg is a frame of the source
  // video. The posting times are in Japan time.
  movements: [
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
    }
  ]
});
