/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "da-niao-shen-yun",
  title: "打鸟（申云）",
  titleTranslation: "Bird Hunting (Shen Yun)",
  titleSort: "3Da Niao (Shen Yun)",
  language: "zh",
  translationLanguage: "en",
  thumbnail: "work.jpg",  // shown when the work is selected (Ju Lian's Peony and Butterflies; see backgrounds.md)
  thumbnailTitle: "Peony and Butterflies",
  thumbnailPainter: "Ju Lian 居廉",
  description: "邵阳花鼓戏的传统小戏：青年猎手三毛箭上山打鸟，遇到了心上人毛姑娘。据上传者介绍，此戏原为邵阳花鼓戏，由老艺人王佑生整理演出，李明珍饰毛姑娘；湖南省花鼓戏剧院建院初期派演员到邵阳学习，唐镜明等人向李明珍学会此戏带回剧院，此后传唱七十余年，唐钟璧等都曾饰演毛姑娘。\n这里只有一段选段（1分43秒）：毛姑娘独唱春光、盼燕儿归来，到三毛箭出场为止。上传者说，申云老师一直不满意这份录像，但她演《打鸟》的影像资料很少；她对表演有所改动，学京剧花旦系上了四喜带。录像年份与演出场合不详。唱词依照视频的字幕，附英文翻译。\n演出：毛姑娘：申云。由“手摘桂蕊待向少年抛”上传至哔哩哔哩（2025年2月3日）。\n来源：哔哩哔哩 https://www.bilibili.com/video/BV1baPDeZE86/",
  descriptionTranslation: "A traditional short play of Shaoyang Huagu opera: San Maojian, a young hunter, goes up the mountain to shoot birds and meets Miss Mao, the girl he loves. According to the uploader, the play comes from Shaoyang Huagu opera, where the veteran performer Wang Yousheng arranged and staged it, with Li Mingzhen as Miss Mao. In the early years of the Hunan Huagu Opera Theatre, Tang Jingming and others went to Shaoyang, learned the play from Li Mingzhen and brought it back to the theatre, where it has been sung for over seventy years; Tang Zhongbi and others have since played Miss Mao.\nOnly an excerpt is here (1:43): Miss Mao sings of spring and longs for the swallows to return, up to San Maojian's entrance. The uploader says that Shen Yun was never satisfied with this recording, but little footage of her in this play exists; she changed the part a little, wearing a sixi sash as Beijing-opera huadan do. The year and occasion of the recording are unknown. The words follow the video's subtitles, with an English translation.\nPerformance: Miss Mao: Shen Yun. Uploaded to Bilibili by 手摘桂蕊待向少年抛 (3 February 2025).\nSource: Bilibili, https://www.bilibili.com/video/BV1baPDeZE86/",
  // The whole excerpt is one movement. The source is −5 LUFS with peaks over full scale; it was brought to −18 LUFS
  // with a fixed gain (−13 dB), and faded out over the last 0.3 s because the clip stops mid-scene. A copy of the video
  // is kept in local/, which .gitignore keeps out of git.
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "到春来（选段）",
      titleTranslation: "Spring Has Come (excerpt)",
      voicing: "毛姑娘：申云",
      voicingTranslation: "Miss Mao: Shen Yun",
      description: "Video 0:00–1:42.7",
      audio: "Chapter1.mp3",
      background: "Chapter1-bg.jpg",
      backgroundTitle: "Swallow on Flowering Peach Branch",
      backgroundPainter: "an unknown Ming-dynasty artist"
    }
  ]
});
