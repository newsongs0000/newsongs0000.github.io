/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "liu-hai-kan-qiao",
  title: "刘海砍樵（陈适宜、夏思娓）",
  titleTranslation: "Liu Hai Cuts Firewoods (Chen Shiyi, Xia Siwei)",
  titleSort: "2Liu Hai Kan Qiao (Chen Shiyi, Xia Siwei)",  // sorts before the other recording (Li Zuo, Shen Yun)
  language: "zh",
  translationLanguage: "en",
  thumbnail: "../LiuHaiKanQiao_LiZuo_ShenYun/work.jpg",  // the same picture as the other recording (Liu Haichan, Yuan dynasty;
                                                         // see ../LiuHaiKanQiao_LiZuo_ShenYun/backgrounds.md)
  thumbnailTitle: "Liu Haichan 刘海蟾 (14th century)",  // the thumbnail's caption: title, then "by" painter
  thumbnailPainter: "an unknown Yuan-dynasty artist",
  description: "长沙花鼓戏的传统小戏，湖南花鼓戏的经典代表剧目。常德樵夫刘海家贫，事母至孝；狐仙胡秀英（狐家九姐妹之一）爱他勤劳孝顺，先暗中帮他砍柴，又在他下山时拦路相见，自报家门，主动求婚。刘海与她约法三章后，二人一同回家成亲。末段“比古调”（“刘海哥，你是我的夫哟”）二人以牛郎织女相比，是花鼓戏最为人熟知的唱段之一。\n这里按剧情分为三段：砍樵、相会、比古调（并非原剧的分场）。唱词与对白用长沙方言，依照来源视频的字幕；每行附英文翻译，说话的角色改变时注明角色。\n演出：湖南省花鼓戏保护传承中心；刘海：陈适宜，胡秀英：夏思娓。第八届中国戏曲文化周（北京园博园，2024年9月27日至10月3日）的现场录像，由“岁月如梭方正”上传至哔哩哔哩（2025年9月9日）。\n来源：哔哩哔哩 https://www.bilibili.com/video/BV1gTH2zDE5P/",
  descriptionTranslation: "A traditional short play of Changsha Huagu opera, and a classic of the Hunan Huagu repertoire. Liu Hai, a poor woodcutter of Changde, is devoted to his mother. The fox fairy Hu Xiuying (one of nine fox sisters) loves him for his diligence and devotion: first she secretly helps him cut his firewood, then she stops him on his way down the mountain, tells him who she is and proposes to him. Liu Hai sets three conditions, and the two go home together to be married. In the final part, the Bi Gu Diao (\"Brother Liu Hai, you are my husband\"), they compare each other to the Cowherd and the Weaver Girl; it is one of the best-known songs of Huagu opera.\nThe play is divided here into three parts by its story: Cutting Firewoods, The Meeting and Bi Gu Diao (not the play's own scenes). The sung and spoken words are in the Changsha dialect and follow the subtitles of the source video. Each line has an English translation, and the speaker is named when it changes.\nPerformance: Hunan Huagu Opera Protection and Inheritance Center; Liu Hai: Chen Shiyi, Hu Xiuying: Xia Siwei. Recorded live at the 8th Chinese Opera Culture Week (Beijing Garden Expo Park, 27 September – 3 October 2024), uploaded to Bilibili by 岁月如梭方正 (9 September 2025).\nSource: Bilibili, https://www.bilibili.com/video/BV1gTH2zDE5P/",
  // The video is one continuous performance (25:46). It is cut into three movements at quiet moments:
  // 10:51.8, after Liu Hai has left the stage and before Hu Xiuying's offstage call, and 21:57.0, in the pause
  // after "好好好，走咯". The whole performance was brought to −18 LUFS with one fixed gain (−2.2 dB), so the
  // movements keep their relative loudness (the final duet is louder). A copy of the video is kept in local/,
  // which .gitignore keeps out of git.
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "砍樵",
      titleTranslation: "Cutting Firewoods",
      voicing: "刘海：陈适宜；胡秀英：夏思娓",
      voicingTranslation: "Liu Hai: Chen Shiyi; Hu Xiuying: Xia Siwei",
      description: "Video 0:00–10:51.8",
      audio: "Chapter1.mp3",
      background: "../LiuHaiKanQiao_LiZuo_ShenYun/Chapter1-bg.jpg",
      backgroundTitle: "The Woodcutter of Luofu 罗浮山樵图 (1366)",
      backgroundPainter: "Chen Ruyan 陈汝言"
    },
    {
      id: "ch2",
      number: "II",
      title: "相会",
      titleTranslation: "The Meeting",
      voicing: "刘海：陈适宜；胡秀英：夏思娓",
      voicingTranslation: "Liu Hai: Chen Shiyi; Hu Xiuying: Xia Siwei",
      description: "Video 10:51.8–21:57.0",
      audio: "Chapter2.mp3",
      background: "../LiuHaiKanQiao_LiZuo_ShenYun/Chapter2-bg.jpg",
      backgroundTitle: "Qiaoqing 樵青, the Wood-Girl (1892)",
      backgroundPainter: "Wu Youru 吴友如"
    },
    {
      id: "ch3",
      number: "III",
      title: "比古调",
      titleTranslation: "Bi Gu Diao: The Comparing Song",
      voicing: "刘海：陈适宜；胡秀英：夏思娓",
      voicingTranslation: "Liu Hai: Chen Shiyi; Hu Xiuying: Xia Siwei",
      description: "Video 21:57.0–25:45.7",
      audio: "Chapter3.mp3",
      background: "../LiuHaiKanQiao_LiZuo_ShenYun/Chapter4-bg.jpg",
      backgroundTitle: "The Cowherd and the Weaver Girl 牛郎织女",
      backgroundPainter: "Tang Peihua 唐培华"
    }
  ]
});
