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
  thumbnailTitle: "七里御浜の海2025",
  thumbnailPainter: "@enjoydorone",
  description: "12月6日是日本的“音の日”（声音之日）：1877年的这一天，爱迪生用他发明的留声机录下并放出了声音。日本音频协会（日本オーディオ協会）于1994年定下这个纪念日。\n2026年的音の日，许多人在X（推特）上以 #音の日 为标签分享自己喜欢的声音。这里从中挑选了十二段短视频，有海浪、雨、远处的火车、蒸汽机车炉膛里的火等，去掉了响亮的声音和清楚的谈话，以便入睡。最后一段（XIII）是较长的七里御浜海浪声（14分50秒，只有声音），取自YouTube上的一段视频；第I、II、IV段也是七里御浜的海。\n视频缩小为480p；各段的音量调到一致（−18 LUFS，与大多数作品相近），突然的响声略为柔化，首尾各加了短暂的淡入淡出。视频的版权属于各自的发布者。\n来源：X（推特），2026年12月6日。I–II 三重県御浜町 @MihamaTown_Mie；III ナウル共和国政府観光局 @nauru_japan；IV Enjoydrone @enjoydorone；V ゴーヤーマン @goyaman366；VI 笠島海水浴場 @kasashimamozoku；VII 相馬野馬追執行委員会 @nomaoi_official；VIII はこなん行き @642cassi；IX 華章 @teda186；X 小嶋屋総本店 @kojimayarecruit；XI 三菱自動車 @MMCjpn；XII 真岡鐵道 @mokarailway1988（各段的链接见work.js）。XIII：HealingJapanTV（癒しの国 日本.TV），2022年5月9日上传至YouTube，https://www.youtube.com/watch?v=MT5s2uuXI-w（原视频3小时13分，是同一段14分50秒的影像重复13遍，这里只取一遍）",
  descriptionTranslation: "6 December is Japan's Day of Sound (音の日): on that day in 1877 Edison recorded and played back sound with the phonograph he had invented. The Japan Audio Society set the day in 1994.\nOn the Day of Sound 2026, many people shared the sounds they love on X (Twitter) under the hashtag #音の日. Twelve of those short videos were picked here: waves, rain, a distant train, the fire in a steam locomotive's firebox and more, leaving out loud sounds and clear conversation, to fall asleep to. The last movement (XIII) is a longer recording of the waves at Shichiri-Mihama (14 min 50 s, sound only), from a video on YouTube; Nos. I, II and IV are the sea at Shichiri-Mihama too.\nThe videos are scaled down to 480p; their loudness is made even (−18 LUFS, about as loud as most other works), sudden sounds are softened a little, and each fades in and out briefly. The videos belong to those who posted them.\nSource: X (Twitter), 6 December 2026. I–II Mihama Town, Mie @MihamaTown_Mie; III Nauru Tourism Office @nauru_japan; IV Enjoydrone @enjoydorone; V @goyaman366; VI Kasashima Beach @kasashimamozoku; VII Soma Nomaoi Executive Committee @nomaoi_official; VIII @642cassi; IX @teda186; X Kojimaya Sohonten @kojimayarecruit; XI Mitsubishi Motors @MMCjpn; XII Mooka Railway @mokarailway1988 (each movement's post is linked in work.js). XIII: HealingJapanTV (Healing Japan TV), uploaded to YouTube on 9 May 2022, https://www.youtube.com/watch?v=MT5s2uuXI-w (the video is 3 h 13 min: the same 14 min 50 s of film played 13 times; it is here once)",
  // One movement per post, each a video (see VIDEO in app.js), in the order the user picked them, then XIII, an MP3
  // (see its comment); no lyrics.
  // Each source video was scaled to 480 px on its short side (at most 30 fps), H.264 CRF 33 + AAC 96 kb/s, brought to
  // −18 LUFS with a fixed gain (by the rules of scripts/level-loudness), sample peaks limited to −1.5 dBFS
  // (which softens sudden sounds), with a 0.5 s fade in and a 1 s fade out (sound and picture). ChapterN.jpg is a
  // frame of the source video. The posting times are in Japan time.
  movements: [
    {
      id: "ch7",
      number: "VII",
      title: "相馬野馬追進行の合図法螺貝の音",
      titleTranslation: "The Conch-Shell Horn That Signals the Soma Nomaoi",
      voicing: "相馬野馬追執行委員会",
      voicingTranslation: "Soma Nomaoi Executive Committee",
      description: "@nomaoi_official, 2026-12-06 07:00: 相馬野馬追全体の進行の合図であり祈りの所作であり螺役騎馬と呼ばれる武者が馬上にて吹き鳴らす…法螺貝の音 https://x.com/nomaoi_official/status/2129335004065128454",
      video: "Chapter7.mp4",
      thumbnail: "Chapter7.jpg",
      thumbnailTitle: "相馬野馬追進行の合図法螺貝の音",
      thumbnailPainter: "@nomaoi_official"
    },
    {
      id: "ch9",
      number: "IX",
      title: "多良間島八月踊り父母に別れを告げる歌",
      titleTranslation: "Tarama Island Hachigatsu Odori: Song of Farewell to Father and Mother",
      voicing: "華章",
      voicingTranslation: "@teda186",
      description: "@teda186, 2026-12-06 22:26: 多良間島の八月踊り、忠臣中曽根豊見親のオーガマ・クイガマが鬼虎退治の酒宴前に父母に別れを告げる歌。 https://x.com/teda186/status/2129568245997056283",
      video: "Chapter9.mp4",
      thumbnail: "Chapter9.jpg",
      thumbnailTitle: "多良間島八月踊り",
      thumbnailPainter: "@teda186"
    },
    {
      id: "ch11",
      number: "XI",
      title: "三菱新型『パジェロ』",
      titleTranslation: "Mitsubishi's New Pajero",
      voicing: "三菱自動車工業",
      voicingTranslation: "Mitsubishi Motors",
      description: "@MMCjpn, 2026-12-06 10:00: 新型『パジェロ』…その様々な音を、音声をONにしてお楽しみください https://x.com/MMCjpn/status/2129380402619940990",
      video: "Chapter11.mp4",
      thumbnail: "Chapter11.jpg",
      thumbnailTitle: "三菱新型『パジェロ』",
      thumbnailPainter: "@MMCjpn"
    },
    {
      id: "ch8",
      number: "VIII",
      title: "電車交差点",
      titleTranslation: "Railway Crossing",
      voicing: "はこなん行き",
      voicingTranslation: "@642cassi",
      description: "@642cassi, 2026-12-06 19:41 https://x.com/642cassi/status/2129526587779612912",
      video: "Chapter8.mp4",
      thumbnail: "Chapter8.jpg",
      thumbnailTitle: "電車交差点",
      thumbnailPainter: "@642cassi"
    },
    {
      id: "ch12",
      number: "XII",
      title: "真岡鐵道SLの釜の中",
      titleTranslation: "Inside the Firebox of the Mooka Railway's Steam Locomotive",
      voicing: "真岡鐵道",
      voicingTranslation: "Mooka Railway",
      description: "@mokarailway1988, 2026-12-06 17:57: ﾊﾟﾁﾊﾟﾁ…ﾊﾟﾁﾊﾟﾁ…🔥 (SLの釜の中です) #C1266 https://x.com/mokarailway1988/status/2129500573615677911",
      video: "Chapter12.mp4",
      thumbnail: "Chapter12.jpg",
      thumbnailTitle: "真岡鐵道SLの釜の中",
      thumbnailPainter: "@mokarailway1988"
    },
    {
      id: "ch6",
      number: "VI",
      title: "笠島海水浴場電車雨が降り",
      titleTranslation: "Kasashima Beach: a Train in the Rain",
      voicing: "笠島海水浴場",
      voicingTranslation: "Kasashima Beach",
      description: "@kasashimamozoku, 2026-12-06 06:19: 12月6日 雨が降り続きます☔️ https://x.com/kasashimamozoku/status/2129324904042618932",
      video: "Chapter6.mp4",
      thumbnail: "Chapter6.jpg",
      thumbnailTitle: "笠島海水浴場電車雨が降り",
      thumbnailPainter: "@kasashimamozoku"
    },
    {
      id: "ch10",
      number: "X",
      title: "新潟県波打際の風景",
      titleTranslation: "The Water's Edge, Niigata Prefecture",
      voicing: "小嶋屋総本店 採用担当",
      voicingTranslation: "Kojimaya Sohonten, recruiting",
      description: "@kojimayarecruit, 2026-12-06 09:21: 採用担当がつい録画したくなってしまうのは波打際の風景です https://x.com/kojimayarecruit/status/2129370670664655049",
      video: "Chapter10.mp4",
      thumbnail: "Chapter10.jpg",
      thumbnailTitle: "新潟県波打際の風景",
      thumbnailPainter: "@kojimayarecruit"
    },
    {
      id: "ch1",
      number: "I",
      title: "三重県御浜町",
      titleTranslation: "Mihama, Mie Prefecture",
      voicing: "三重県御浜町",
      voicingTranslation: "Mihama Town, Mie",
      description: "@MihamaTown_Mie, 2026-12-06 07:30: 聞いてください。きっと、聞いたことのない波の音が聞こえます👂 https://x.com/MihamaTown_Mie/status/2129342556332839366",
      video: "Chapter1.mp4",
      thumbnail: "Chapter1.jpg",
      thumbnailTitle: "三重県御浜町",
      thumbnailPainter: "@MihamaTown_Mie"
    },
    {
      id: "ch2",
      number: "II",
      title: "三重県御浜町",
      titleTranslation: "Mihama, Mie Prefecture",
      voicing: "三重県御浜町",
      voicingTranslation: "Mihama Town, Mie",
      description: "@MihamaTown_Mie, 2026-12-06 20:30: 最後にもう一つ波音の動画を... https://x.com/MihamaTown_Mie/status/2129538927896006730",
      video: "Chapter2.mp4",
      thumbnail: "Chapter2.jpg",
      thumbnailTitle: "三重県御浜町",
      thumbnailPainter: "@MihamaTown_Mie"
    },
    {
      id: "ch3",
      number: "III",
      title: "ナウル共和国",
      titleTranslation: "Republic of Nauru",
      voicing: "ナウル共和国政府観光局",
      voicingTranslation: "Nauru Tourism Office in Japan",
      description: "@nauru_japan, 2026-12-06 22:26 https://x.com/nauru_japan/status/2129568222936740347",
      video: "Chapter3.mp4",
      thumbnail: "Chapter3.jpg",
      thumbnailTitle: "ナウル共和国",
      thumbnailPainter: "@nauru_japan"
    },
    {
      id: "ch4",
      number: "IV",
      title: "七里御浜の海2025",
      titleTranslation: "The Sea at Shichiri-Mihama, 2025",
      voicing: "Enjoydrone",
      voicingTranslation: "Enjoydrone",
      description: "@enjoydorone, 2026-12-06 22:18: 去年のちょうど今頃の七里御浜の海。 https://x.com/enjoydorone/status/2129566031148662984",
      video: "Chapter4.mp4",
      thumbnail: "Chapter4.jpg",
      thumbnailTitle: "七里御浜の海2025",
      thumbnailPainter: "@enjoydorone"
    },
    {
      id: "ch5",
      number: "V",
      title: "八重山の静かな波",
      titleTranslation: "Quiet Waves of Yaeyama",
      voicing: "ゴーヤーマン",
      voicingTranslation: "Goyaman",
      description: "@goyaman366, 2026-12-06 20:05: 八重山の静かな波の音をどうぞ https://x.com/goyaman366/status/2129532762935951478",
      video: "Chapter5.mp4",
      thumbnail: "Chapter5.jpg",
      thumbnailTitle: "八重山の静かな波",
      thumbnailPainter: "@goyaman366"
    },
    // Not from #音の日: HealingJapanTV's 3-hour video of the waves at Shichiri-Mihama, which plays the same 14:50 of
    // film 13 times (the 2nd cycle starts at 890.06 s, the others every 889.92 s after it; they match the first by
    // cross-correlation, r 0.92–0.98; only the first has subtitles, the sound is the same). Chapter13.mp3 is
    // 0:00–14:50.06, the first cycle: waves only (no music or voice: its tonality is that of the waves throughout).
    // Cut from the YouTube Opus audio (251), brought to −18 LUFS with a fixed gain (−2.9 dB) by the rules of
    // scripts/level-loudness, the video's own 3 s fade in kept, a 1.5 s fade out added (the cycles cross-fade
    // there), LAME 128 kb/s, tagged level_loudness. Chapter13.jpg is a 1280×720 frame of its sunrise, without
    // subtitles. At 14:50 it plays once even while repeating (see REPEAT_MIN_SECONDS in app.js)
    {
      id: "ch13",
      number: "XIII",
      title: "七里御浜の波の音",
      titleTranslation: "The Sound of Waves at Shichiri-Mihama",
      voicing: "HealingJapanTV",
      voicingTranslation: "HealingJapanTV",
      description: "YouTube, HealingJapanTV, 2022-05-09: 【波の音】三重県 世界遺産・七里御浜（自然音でリラックスする3時間） https://www.youtube.com/watch?v=MT5s2uuXI-w (0:00–14:50, the first of its 13 cycles)",
      audio: "Chapter13.mp3",
      thumbnail: "Chapter13.jpg",
      thumbnailTitle: "七里御浜の朝日",
      thumbnailPainter: "HealingJapanTV"
    }
  ]
});
