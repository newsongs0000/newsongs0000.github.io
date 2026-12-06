/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "favorite-christmas-carols-zh",
  title: "中文圣诞颂歌",
  titleTranslation: "Christmas Carols in Chinese",
  titleSort: "Favorite Christmas Carols (Chinese)",  // sorts right after the English work
  language: "zh",
  translationLanguage: "en",
  thumbnail: "work.jpg",  // shown when the work is selected (Gentile da Fabriano's Adoration of the Magi;
                         // see backgrounds.md)
  thumbnailTitle: "The Adoration of the Magi (1423)",  // the thumbnail's caption: title, then "by" painter
  thumbnailPainter: "Gentile da Fabriano",
  description: "《Favorite Christmas Carols》中十一首圣诞颂歌的中文版：普世欢腾、马槽歌、三博士、新生王歌（听啊，天使高声唱）、这位奇妙婴孩是谁、齐来崇拜歌、小伯利恒、啊！圣善夜！、夜半歌声、圣诞佳音歌、平安夜。中文歌词依照来源视频的说明文字，是中文圣诗集的通行译本（如刘廷芳1933年所译的《平安夜》）；每行附上它所对应的英文原词。英文版其余的十一首没有收录：大多没有通行的中文圣诗译本，铃儿响叮当等歌曲的中文歌词则版本不一。\n录音：第1、3–7、9–11首出自一套中文赞美诗CD的圣诞专辑（CD07），演唱者不详，由曾远山上传至YouTube（2019年）；第2、8首为男高音朱小平（Ping）独唱，见YouTube频道“小平心歌 Ping Hymns”（2025年、2023年）。\n来源：YouTube，https://www.youtube.com/channel/UCSPtfey_b_lt0uuNqOywA9w 及 https://www.youtube.com/@PingHymns（各首的视频链接见work.js）",
  descriptionTranslation: "Eleven of the carols of Favorite Christmas Carols, sung in Chinese: Joy to the World, Away in a Manger, We Three Kings, Hark! the Herald Angels Sing, What Child Is This?, O Come, All Ye Faithful, O Little Town of Bethlehem, O Holy Night, It Came Upon the Midnight Clear, The First Noel and Silent Night. The Chinese lyrics follow the descriptions of the source videos; they are the usual translations of Chinese hymnals (Silent Night, for example, is Liu Tingfang's translation of 1933). Each line is shown with the English words it translates. The other eleven carols of the English work are not included: most have no established Chinese hymnal translation, and the Chinese words of songs such as Jingle Bells vary.\nRecording: Nos. 1, 3–7 and 9–11 come from the Christmas album (CD07) of a set of Chinese hymn CDs, performers unknown, uploaded to YouTube by 曾远山 (2019); Nos. 2 and 8 are sung by the tenor Zhu Xiaoping (Ping) on the YouTube channel Ping Hymns (2025 and 2023).\nSource: YouTube, https://www.youtube.com/channel/UCSPtfey_b_lt0uuNqOywA9w and https://www.youtube.com/@PingHymns (each movement's video is listed in work.js)",
  // One movement per carol, in the order of the English work. The pictures are the English work's
  // (../FavoriteCarols, credited in its backgrounds.md), except No. 3's (see backgrounds.md here).
  // The audio was brought to −18 LUFS with a fixed gain, like the other works.
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "普世欢腾",
      titleTranslation: "Joy to the World",
      voicing: "演唱者不详",
      voicingTranslation: "Performers unknown",
      description: "CD07-01, https://www.youtube.com/watch?v=pjGc2tT7SsU",
      audio: "Chapter1.mp3",
      background: "../FavoriteCarols/Chapter4-bg.jpg",
      backgroundTitle: "Adoration of the Shepherds (Portinari Altarpiece, central panel)",
      backgroundPainter: "Hugo van der Goes"
    },
    {
      id: "ch2",
      number: "II",
      title: "马槽歌",
      titleTranslation: "Away in a Manger",
      voicing: "男高音：朱小平（Ping）；钢琴：Kaleb Brasee",
      voicingTranslation: "Zhu Xiaoping (Ping), tenor; Kaleb Brasee, piano",
      description: "Ping Hymns, https://www.youtube.com/watch?v=2CP24NizYCQ",
      audio: "Chapter2.mp3",
      background: "../FavoriteCarols/Chapter8-bg.jpg",
      backgroundTitle: "The Nativity",
      backgroundPainter: "Federico Barocci"
    },
    {
      id: "ch3",
      number: "III",
      title: "三博士",
      titleTranslation: "We Three Kings of Orient Are",
      voicing: "演唱者不详",
      voicingTranslation: "Performers unknown",
      description: "CD07-05, https://www.youtube.com/watch?v=iIzt9UvnzEw",
      audio: "Chapter3.mp3",
      background: "Chapter3-bg.jpg",
      backgroundTitle: "The Adoration of the Magi",
      backgroundPainter: "Gentile da Fabriano"
    },
    {
      id: "ch4",
      number: "IV",
      title: "新生王歌",
      titleTranslation: "Hark! the Herald Angels Sing",
      subtitle: "听啊，天使高声唱",
      subtitleTranslation: "Hark! the herald angels sing",
      voicing: "演唱者不详",
      voicingTranslation: "Performers unknown",
      description: "CD07-06, https://www.youtube.com/watch?v=F6NfZ3Q3OeI",
      audio: "Chapter4.mp3",
      background: "../FavoriteCarols/Chapter1-bg.jpg",
      backgroundTitle: "The Mystical Nativity",
      backgroundPainter: "Sandro Botticelli"
    },
    {
      id: "ch5",
      number: "V",
      title: "这位奇妙婴孩是谁",
      titleTranslation: "What Child Is This?",
      voicing: "演唱者不详",
      voicingTranslation: "Performers unknown",
      description: "CD07-04, https://www.youtube.com/watch?v=RhEOaD7Kej0",
      audio: "Chapter5.mp3",
      background: "../FavoriteCarols/Chapter2-bg.jpg",
      backgroundTitle: "Adoration of the Shepherds",
      backgroundPainter: "Gerard van Honthorst"
    },
    {
      id: "ch6",
      number: "VI",
      title: "齐来崇拜歌",
      titleTranslation: "O Come, All Ye Faithful",
      voicing: "演唱者不详",
      voicingTranslation: "Performers unknown",
      description: "CD07-02, https://www.youtube.com/watch?v=h1T1dkk5odY",
      audio: "Chapter6.mp3",
      background: "../FavoriteCarols/Chapter3-bg.jpg",
      backgroundTitle: "Adoration of the Shepherds",
      backgroundPainter: "Bartolomé Esteban Murillo"
    },
    {
      id: "ch7",
      number: "VII",
      title: "小伯利恒",
      titleTranslation: "O Little Town of Bethlehem",
      voicing: "演唱者不详",
      voicingTranslation: "Performers unknown",
      description: "CD07-10, https://www.youtube.com/watch?v=ed-c_Zcf49Q",
      audio: "Chapter7.mp3",
      background: "../FavoriteCarols/Chapter5-bg.jpg",
      backgroundTitle: "The Census at Bethlehem",
      backgroundPainter: "Pieter Bruegel the Elder"
    },
    {
      id: "ch8",
      number: "VIII",
      title: "啊！圣善夜！",
      titleTranslation: "O Holy Night",
      voicing: "男高音：朱小平（Ping）",
      voicingTranslation: "Zhu Xiaoping (Ping), tenor",
      description: "Ping Hymns, https://www.youtube.com/watch?v=Bd2J4WhFN5w",
      audio: "Chapter8.mp3",
      background: "../FavoriteCarols/Chapter6-bg.jpg",
      backgroundTitle: "The Nativity at Night",
      backgroundPainter: "Geertgen tot Sint Jans"
    },
    {
      id: "ch9",
      number: "IX",
      title: "夜半歌声",
      titleTranslation: "It Came Upon the Midnight Clear",
      voicing: "演唱者不详",
      voicingTranslation: "Performers unknown",
      description: "CD07-09, https://www.youtube.com/watch?v=fn1_8clHCGc",
      audio: "Chapter9.mp3",
      background: "../FavoriteCarols/Chapter7-bg.jpg",
      backgroundTitle: "Angels Announcing the Birth of Christ to the Shepherds",
      backgroundPainter: "Govert Flinck"
    },
    {
      id: "ch10",
      number: "X",
      title: "圣诞佳音歌",
      titleTranslation: "The First Noel",
      voicing: "演唱者不详",
      voicingTranslation: "Performers unknown",
      description: "CD07-11, https://www.youtube.com/watch?v=qnoSsDD9YZc",
      audio: "Chapter10.mp3",
      background: "../FavoriteCarols/Chapter10-bg.jpg",
      backgroundTitle: "The Star of Bethlehem",
      backgroundPainter: "Edward Burne-Jones"
    },
    {
      id: "ch11",
      number: "XI",
      title: "平安夜",
      titleTranslation: "Silent Night",
      voicing: "演唱者不详",
      voicingTranslation: "Performers unknown",
      description: "CD07-12, https://www.youtube.com/watch?v=D_cV2AR_Y80",
      audio: "Chapter11.mp3",
      background: "../FavoriteCarols/Chapter11-bg.jpg",
      backgroundTitle: "The Holy Night",
      backgroundPainter: "Correggio"
    }
  ]
});
