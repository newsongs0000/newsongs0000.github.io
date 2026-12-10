/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
/* On this computer only: this folder (local/) is git-ignored, so GitHub Pages never has it and skips the song. The
   song (1963) and the recording are under copyright, so neither the recording nor the lyrics may be published. */
onePageMp3Work({
  id: "most-wonderful-time",
  title: "It's the Most Wonderful Time of the Year",
  titleTranslation: "一年中最美好的时光",
  titleSort: "It's the Most Wonderful Time of the Year",
  language: "en",
  translationLanguage: "zh",
  year: 1963,
  thumbnail: "Chapter1.jpg",  // the picture of the YouTube upload (the album's portrait of Andy Williams)
  thumbnailTitle: "It's the Most Wonderful Time of the Year (Official Audio)",
  thumbnailPainter: "Andy Williams, YouTube",
  description: "A Christmas song written in 1963 by Edward Pola and George Wyle, sung by Andy Williams on The Andy Williams Christmas Album (Columbia, 1963), the first of his eight Christmas albums; arranged by Johnny Mandel, produced and conducted by Robert Mersey. A brisk, cheerful song about the joys of the holiday season: children and parties, friends coming to call, carols in the snow and stories of Christmases long ago.\nNo lyrics: the words are under copyright, so only the song plays.\nKept on this computer only: the song and the recording are under copyright, so it is not published on the website. Its loudness is −18 LUFS, like the other leveled works.\nRecording: Andy Williams, 1963, as uploaded to his official YouTube channel on 26 August 2016.\nSource: YouTube, https://www.youtube.com/watch?v=AN_R4pR1hck",
  descriptionTranslation: "一首圣诞歌曲，由爱德华·波拉（Edward Pola）和乔治·怀尔（George Wyle）于1963年创作，安迪·威廉斯（Andy Williams）演唱，收入《安迪·威廉斯圣诞专辑》（The Andy Williams Christmas Album，哥伦比亚唱片，1963年），这是他八张圣诞专辑中的第一张；编曲约翰尼·曼德尔（Johnny Mandel），制作与指挥罗伯特·默西（Robert Mersey）。歌曲轻快欢乐，唱的是节日的种种欢喜：孩子与聚会，朋友来访，雪中唱颂歌，讲述从前的圣诞故事。\n没有歌词：歌词仍受版权保护，所以这里只播放歌曲。\n只保存在这台电脑上：歌曲和录音都受版权保护，所以不发布到网站上。音量调到−18 LUFS，与其他调整过音量的作品相同。\n录音：安迪·威廉斯，1963年；2016年8月26日上传至他的YouTube官方频道。\n来源：YouTube https://www.youtube.com/watch?v=AN_R4pR1hck",
  // The official upload "Andy Williams - It's the Most Wonderful Time of the Year (Official Audio)" (2:34), its Opus
  // audio (251), which starts and ends in silence. Chapter1.mp3 is all of it, brought by the rules of
  // scripts/level-loudness from −12.4 LUFS (LRA 4.5, true peak −0.2 dBFS) by −5.6 dB to −18.2 LUFS (the limiter at
  // −1.5 dBFS has nothing to do; no fades needed), LAME 192 kb/s (3.5 MB), tagged level_loudness. Chapter1.jpg is the
  // upload's 1280×720 YouTube picture. Credits: Wikipedia, "It's the Most Wonderful Time of the Year" and
  // "The Andy Williams Christmas Album".
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "It's the Most Wonderful Time of the Year",
      titleTranslation: "一年中最美好的时光",
      voicing: "Andy Williams, with chorus and orchestra",
      voicingTranslation: "安迪·威廉斯演唱，合唱与管弦乐队伴奏",
      description: "YouTube, Andy Williams, 2016-08-26 https://www.youtube.com/watch?v=AN_R4pR1hck",
      audio: "Chapter1.mp3"
    }
  ]
});
