/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "liu-hai-kan-qiao-li-zuo",
  title: "刘海砍樵（李左、申云）",
  titleTranslation: "Liu Hai Cuts Firewoods (Li Zuo, Shen Yun)",
  titleSort: "1Liu Hai Kan Qiao (Li Zuo, Shen Yun)",  // sorts after the other recording of the play
  language: "zh",
  translationLanguage: "en",
  thumbnail: "../LiuHaiKanQiao_ChenShiyi_XiaSiwei/work.jpg",  // the same picture as the other recording (Liu Haichan, Yuan dynasty;
                                          // see ../LiuHaiKanQiao_ChenShiyi_XiaSiwei/backgrounds.md)
  thumbnailTitle: "Liu Haichan 刘海蟾 (14th century)",
  thumbnailPainter: "an unknown Yuan-dynasty artist",
  description: "长沙花鼓戏传统小戏《刘海砍樵》的片段，湖南省花鼓戏剧院演出的舞台录像（录制年份不详）。比陈适宜、夏思娓演出的版本多出一段：刘海自觉家贫，配不上胡秀英，便假意应允婚事，好脱身下山；胡秀英识破，抄小路追上他，二人重逢后刘海约法三章，再一同唱“比古调”回家成亲。\n这里按剧情分为四段：砍樵、相会、追赶、比古调（并非原剧的分场）。唱词与对白用长沙方言，依照视频的字幕；每行附英文翻译，说话的角色改变时注明角色。\n改编、执行导演：银汉光；音乐设计：左希宾、张国辉；司鼓：任果明；主弦：卜再庭；刘海：李左，胡秀英：申云；演奏：湖南省花鼓戏剧院演出团乐队；录像导演：吴继成。由“飞龙（弘扬戏曲文化）”上传至YouTube（2020年3月1日）。\n来源：YouTube https://www.youtube.com/watch?v=f65xGgYl6r0",
  descriptionTranslation: "An excerpt of the traditional Changsha Huagu play Liu Hai Cuts Firewoods, in a stage video by the Hunan Huagu Opera Theatre (year of recording unknown). It has one more part than the version with Chen Shiyi and Xia Siwei: Liu Hai feels too poor for Hu Xiuying, so he pretends to agree to the marriage in order to get away down the mountain. She sees through him, takes a shortcut and catches up with him; once they meet again, he sets three conditions, and they sing the Bi Gu Diao on their way home to be married.\nThe play is divided here into four parts by its story: Cutting Firewoods, The Meeting, The Chase and Bi Gu Diao (not the play's own scenes). The sung and spoken words are in the Changsha dialect and follow the video's subtitles. Each line has an English translation, and the speaker is named when it changes.\nAdapted and directed by Yin Hanguang; music: Zuo Xibin and Zhang Guohui; drum: Ren Guoming; lead fiddle: Bu Zaiting; Liu Hai: Li Zuo, Hu Xiuying: Shen Yun; band of the Hunan Huagu Opera Theatre; video director: Wu Jicheng. Uploaded to YouTube by 飞龙（弘扬戏曲文化） (1 March 2020).\nSource: YouTube, https://www.youtube.com/watch?v=f65xGgYl6r0",
  // The video (27:49) opens with title cards and credits over the music and ends with credits. It is cut into four
  // movements at short silences: 6:51.25, after Liu Hai's exit; 16:05.0, before Liu Hai's aside; 23:57.0, after
  // "好，那就走喽". The whole video was brought to −18 LUFS with one fixed gain (−10 dB; the source is −8 LUFS
  // with peaks over full scale). Two obvious subtitle typos are corrected: 胡九苇 → 胡九尾 and 一言即出 → 一言既出.
  // A copy of the video is kept in local/, which .gitignore keeps out of git.
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "砍樵",
      titleTranslation: "Cutting Firewoods",
      voicing: "刘海：李左；胡秀英：申云",
      voicingTranslation: "Liu Hai: Li Zuo; Hu Xiuying: Shen Yun",
      description: "Video 0:00–6:51.25",
      audio: "Chapter1.mp3",
      background: "../LiuHaiKanQiao_ChenShiyi_XiaSiwei/Chapter1-bg.jpg",
      backgroundTitle: "The Woodcutter of Luofu 罗浮山樵图 (1366)",
      backgroundPainter: "Chen Ruyan 陈汝言"
    },
    {
      id: "ch2",
      number: "II",
      title: "相会",
      titleTranslation: "The Meeting",
      voicing: "刘海：李左；胡秀英：申云",
      voicingTranslation: "Liu Hai: Li Zuo; Hu Xiuying: Shen Yun",
      description: "Video 6:51.25–16:05.0",
      audio: "Chapter2.mp3",
      background: "../LiuHaiKanQiao_ChenShiyi_XiaSiwei/Chapter2-bg.jpg",
      backgroundTitle: "Qiaoqing 樵青, the Wood-Girl (1892)",
      backgroundPainter: "Wu Youru 吴友如"
    },
    {
      id: "ch3",
      number: "III",
      title: "追赶",
      titleTranslation: "The Chase",
      voicing: "刘海：李左；胡秀英：申云",
      voicingTranslation: "Liu Hai: Li Zuo; Hu Xiuying: Shen Yun",
      description: "Video 16:05.0–23:57.0",
      audio: "Chapter3.mp3",
      background: "Chapter3-bg.jpg",
      backgroundTitle: "Travelers in an Autumn Landscape",
      backgroundPainter: "Chen Hongshou 陈洪绶"
    },
    {
      id: "ch4",
      number: "IV",
      title: "比古调",
      titleTranslation: "Bi Gu Diao: The Comparing Song",
      voicing: "刘海：李左；胡秀英：申云",
      voicingTranslation: "Liu Hai: Li Zuo; Hu Xiuying: Shen Yun",
      description: "Video 23:57.0–27:48.6",
      audio: "Chapter4.mp3",
      background: "../LiuHaiKanQiao_ChenShiyi_XiaSiwei/Chapter3-bg.jpg",
      backgroundTitle: "The Cowherd and the Weaver Girl 牛郎织女",
      backgroundPainter: "Tang Peihua 唐培华"
    }
  ]
});
