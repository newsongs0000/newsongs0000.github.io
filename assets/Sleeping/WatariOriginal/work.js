/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "watari-original",
  title: "波打ち際のちゃぷちゃぷ優しい水の音（原音）",
  titleTranslation: "Water Lapping Gently at the Shore (original level)",
  titleSort: "Watari (original level)",  // sorts right after the leveled one
  language: "ja",
  translationLanguage: "en",
  year: 2024,
  thumbnail: "../Watari/Chapter1.jpg",  // the leveled one's picture, a frame of the video
  thumbnailTitle: "福岡県福津市 渡",
  thumbnailPainter: "Sound Art of Nature",
  description: "与《波打ち際のちゃぷちゃぷ優しい水の音》是同一段录音，保持原始音量，未经处理：水花声保持原样，但比Sleeping的其他各段轻约16 dB（−33.9 LUFS），播放时请调高音量。\n福冈县福津市渡（わたり）的岩岸边，海水轻轻拍打着岩石，远处有潮声，偶尔有隐约的鸟鸣。只有声音，没有音乐和旁白。原视频长1小时，是同一段录音反复播放；这里只取一遍（10分30秒）。\n录音：Sound Art of Nature（音乐家Masako MUSICA），2024年4月23日上传至YouTube。\n来源：YouTube https://www.youtube.com/watch?v=WYhlpjZrIRw",
  descriptionTranslation: "The same recording as 波打ち際のちゃぷちゃぷ優しい水の音, at its original level and unprocessed: the splashes are as recorded, but it is about 16 dB softer than the rest of Sleeping (−33.9 LUFS), so turn the volume up for it.\nWater lapping gently against the rocks of the shore at Watari, Fukutsu, Fukuoka Prefecture, the sea murmuring in the distance, now and then a bird faintly. Sound only, with no music or narration. The 1-hour video plays the same recording over and over; it is here once (10 min 30 s).\nRecording: Sound Art of Nature (the musician Masako MUSICA), uploaded to YouTube on 23 April 2024.\nSource: YouTube, https://www.youtube.com/watch?v=WYhlpjZrIRw",
  // The leveled one's recording (see ../Watari/work.js) at its original level, as asked: the same cut of the YouTube
  // Opus audio, encoded (LAME 128 kb/s) with no gain, limiter or fade: −33.9 LUFS, peak −7.1 dBFS. Tagged
  // level_loudness "original, not leveled", so scripts/level-loudness leaves it as it is. Was 音の日 XV.
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "福岡県福津市 渡（原音）",
      titleTranslation: "Watari, Fukutsu, Fukuoka Prefecture (original level)",
      voicing: "Sound Art of Nature",
      voicingTranslation: "Sound Art of Nature (Masako MUSICA)",
      description: "YouTube, Sound Art of Nature, 2024-04-23 https://www.youtube.com/watch?v=WYhlpjZrIRw (0:00–10:30 at its original level, not leveled)",
      audio: "Chapter1.mp3"
    }
  ]
});
