/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "favorite-christmas-carols",
  title: "Favorite Christmas Carols",
  titleTranslation: "圣诞颂歌精选",
  titleSort: "Favorite Christmas Carols",
  language: "en",
  translationLanguage: "zh",
  year: 1962,
  thumbnail: "work.jpg",  // shown when the work (or the Christmas artist) is selected
                         // (Joseph Mohr's autograph of Silent Night; see backgrounds.md)
  thumbnailTitle: "Weyhnachts Lied (Silent Night), autograph by Joseph Mohr, c. 1820",  // the thumbnail's caption: title, then "by" maker
  thumbnailPainter: "Joseph Mohr",
  description: "Twenty-two of the best-loved Christmas carols and songs, in twelve bands: Joy to the World, Away in a Manger, We Three Kings, Hark! the Herald Angels Sing, What Child Is This?, O Come, All Ye Faithful, A Virgin Unspotted, God Rest You Merry, Gentlemen, Deck the Hall, O Little Town of Bethlehem, O Holy Night, It Came Upon the Midnight Clear, The Friendly Beasts, Here We Come A-Wassailing, Good King Wenceslas, O Christmas Tree, The First Noel, Silent Night, Jingle Bells, Up on the House-Top, Jolly Old Saint Nicholas and We Wish You a Merry Christmas. Sung in English, with one verse of O Come, All Ye Faithful in Latin. From The Voice of Firestone, the Firestone Tire & Rubber Company's radio and television program of concert music, whose Christmas albums were sold at Firestone stores.\nRecording: Risë Stevens, mezzo-soprano; Brian Sullivan, tenor; the Firestone Orchestra and Chorus. FTP Records MLP 7005 (LP), 1962.\nSource: Internet Archive, https://archive.org/details/lp_favorite-christmas-carols-from-the-voice-o_ris-stevens-brian-sullivan-the-firestone-o",
  descriptionTranslation: "二十二首最受喜爱的圣诞颂歌与圣诞歌曲，共十二轨：普世欢腾、马槽歌、东方三博士、听啊，天使高声唱、这是何婴孩？、齐来崇拜、无玷童贞女、愿主赐你们安乐、装饰大厅、伯利恒小城、圣善夜、夜半清朗、友善的动物、我们来报佳音、好国王温塞斯拉斯、圣诞树、第一个圣诞、平安夜、铃儿响叮当、屋顶上、快乐的圣尼古拉老人、祝你圣诞快乐。英文演唱，《齐来崇拜》有一段用拉丁文。出自凡世通轮胎橡胶公司的古典音乐广播电视节目《凡世通之声》，其圣诞唱片在凡世通门店出售。\n录音：女中音里瑟·史蒂文斯，男高音布赖恩·沙利文，凡世通管弦乐团与合唱团。FTP Records MLP 7005（唱片），1962年。\n来源：Internet Archive, https://archive.org/details/lp_favorite-christmas-carols-from-the-voice-o_ris-stevens-brian-sullivan-the-firestone-o",
  // One movement per band of the LP (side A: bands 1–6, side B: 7–12). In a medley, each song starts with a
  // heading line (title, authors and year) in its .timing.js.
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "Joy to the World · Away in a Manger · We Three Kings · Hark! the Herald Angels Sing",
      titleTranslation: "普世欢腾 · 马槽歌 · 东方三博士 · 听啊，天使高声唱",
      subtitle: "Medley",
      subtitleTranslation: "联唱",
      voicing: "Chorus and orchestra",
      voicingTranslation: "合唱与管弦乐队",
      audio: "Chapter1.mp3",
      background: "Chapter1-bg.jpg",
      backgroundTitle: "The Mystical Nativity",
      backgroundPainter: "Sandro Botticelli"
    },
    {
      id: "ch2",
      number: "II",
      title: "What Child Is This?",
      titleTranslation: "这是何婴孩？",
      voicing: "Risë Stevens, mezzo-soprano",
      voicingTranslation: "女中音：里瑟·史蒂文斯",
      audio: "Chapter2.mp3",
      background: "Chapter2-bg.jpg",
      backgroundTitle: "Adoration of the Shepherds",
      backgroundPainter: "Gerard van Honthorst"
    },
    {
      id: "ch3",
      number: "III",
      title: "O Come, All Ye Faithful",
      titleTranslation: "齐来崇拜",
      subtitle: "Adeste fideles",
      subtitleTranslation: "拉丁文：Adeste fideles",
      voicing: "Brian Sullivan, tenor",
      voicingTranslation: "男高音：布赖恩·沙利文",
      audio: "Chapter3.mp3",
      background: "Chapter3-bg.jpg",
      backgroundTitle: "Adoration of the Shepherds",
      backgroundPainter: "Bartolomé Esteban Murillo"
    },
    {
      id: "ch4",
      number: "IV",
      title: "A Virgin Unspotted · God Rest You Merry, Gentlemen · Deck the Hall",
      titleTranslation: "无玷童贞女 · 愿主赐你们安乐 · 装饰大厅",
      subtitle: "Medley",
      subtitleTranslation: "联唱",
      voicing: "Chorus and orchestra",
      voicingTranslation: "合唱与管弦乐队",
      audio: "Chapter4.mp3",
      background: "Chapter4-bg.jpg",
      backgroundTitle: "Adoration of the Shepherds (Portinari Altarpiece, central panel)",
      backgroundPainter: "Hugo van der Goes"
    },
    {
      id: "ch5",
      number: "V",
      title: "O Little Town of Bethlehem",
      titleTranslation: "伯利恒小城",
      voicing: "Brian Sullivan, tenor",
      voicingTranslation: "男高音：布赖恩·沙利文",
      audio: "Chapter5.mp3",
      background: "Chapter5-bg.jpg",
      backgroundTitle: "The Census at Bethlehem",
      backgroundPainter: "Pieter Bruegel the Elder"
    },
    {
      id: "ch6",
      number: "VI",
      title: "O Holy Night",
      titleTranslation: "圣善夜",
      subtitle: "Cantique de Noël",
      subtitleTranslation: "法文：Cantique de Noël",
      voicing: "Risë Stevens, mezzo-soprano",
      voicingTranslation: "女中音：里瑟·史蒂文斯",
      audio: "Chapter6.mp3",
      background: "Chapter6-bg.jpg",
      backgroundTitle: "The Nativity at Night",
      backgroundPainter: "Geertgen tot Sint Jans"
    },
    {
      id: "ch7",
      number: "VII",
      title: "It Came Upon the Midnight Clear",
      titleTranslation: "夜半清朗",
      voicing: "Brian Sullivan, tenor",
      voicingTranslation: "男高音：布赖恩·沙利文",
      audio: "Chapter7.mp3",
      background: "Chapter7-bg.jpg",
      backgroundTitle: "Angels Announcing the Birth of Christ to the Shepherds",
      backgroundPainter: "Govert Flinck"
    },
    {
      id: "ch8",
      number: "VIII",
      title: "The Friendly Beasts",
      titleTranslation: "友善的动物",
      voicing: "Risë Stevens, mezzo-soprano",
      voicingTranslation: "女中音：里瑟·史蒂文斯",
      audio: "Chapter8.mp3",
      background: "Chapter8-bg.jpg",
      backgroundTitle: "The Nativity",
      backgroundPainter: "Federico Barocci"
    },
    {
      id: "ch9",
      number: "IX",
      title: "Here We Come A-Wassailing · Good King Wenceslas · O Christmas Tree",
      titleTranslation: "我们来报佳音 · 好国王温塞斯拉斯 · 圣诞树",
      subtitle: "Medley",
      subtitleTranslation: "联唱",
      voicing: "Chorus and orchestra",
      voicingTranslation: "合唱与管弦乐队",
      audio: "Chapter9.mp3",
      background: "Chapter9-bg.jpg",
      backgroundTitle: "Hunters in the Snow",
      backgroundPainter: "Pieter Bruegel the Elder"
    },
    {
      id: "ch10",
      number: "X",
      title: "The First Noel",
      titleTranslation: "第一个圣诞",
      voicing: "Brian Sullivan, tenor",
      voicingTranslation: "男高音：布赖恩·沙利文",
      audio: "Chapter10.mp3",
      background: "Chapter10-bg.jpg",
      backgroundTitle: "The Star of Bethlehem",
      backgroundPainter: "Edward Burne-Jones"
    },
    {
      id: "ch11",
      number: "XI",
      title: "Silent Night",
      titleTranslation: "平安夜",
      subtitle: "Stille Nacht",
      subtitleTranslation: "德文：Stille Nacht",
      voicing: "Risë Stevens, mezzo-soprano",
      voicingTranslation: "女中音：里瑟·史蒂文斯",
      audio: "Chapter11.mp3",
      background: "Chapter11-bg.jpg",
      backgroundTitle: "The Holy Night",
      backgroundPainter: "Correggio"
    },
    {
      id: "ch12",
      number: "XII",
      title: "Jingle Bells · Up on the House-Top · Jolly Old Saint Nicholas · We Wish You a Merry Christmas",
      titleTranslation: "铃儿响叮当 · 屋顶上 · 快乐的圣尼古拉老人 · 祝你圣诞快乐",
      subtitle: "Medley",
      subtitleTranslation: "联唱",
      voicing: "Chorus and orchestra",
      voicingTranslation: "合唱与管弦乐队",
      audio: "Chapter12.mp3",
      background: "Chapter12-bg.jpg",
      backgroundTitle: "The Road, Winter",
      backgroundPainter: "Otto Knirsch, for N. Currier"
    }
  ]
});
