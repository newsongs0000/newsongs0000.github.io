/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
onePageMp3Work({
  id: "watari",
  title: "波打ち際のちゃぷちゃぷ優しい水の音",
  titleTranslation: "Water Lapping Gently at the Shore",
  titleSort: "Watari",
  language: "ja",
  translationLanguage: "en",
  year: 2024,
  thumbnail: "Chapter1.jpg",  // a frame of the video (a single fixed shot)
  thumbnailTitle: "福岡県福津市 渡",
  thumbnailPainter: "Sound Art of Nature",
  description: "福冈县福津市渡（わたり）的岩岸边，海水轻轻拍打着岩石，远处有潮声，偶尔有隐约的鸟鸣。只有声音，没有音乐和旁白。\n原视频长1小时，是同一段14分钟的声音重复播放，这14分钟又是一段10分30秒的录音加上它的开头3分半；这里只取这10分30秒。想整夜播放，请在VIEW OPTIONS中打开Repeat（Song）。原录音很轻（−33.6 LUFS），这里调到−18.6 LUFS，与Sleeping的其他各段相同，较响的水花声因此略为柔化，结尾淡出1.5秒。原始音量的版本见《波打ち際のちゃぷちゃぷ優しい水の音（原音）》。\n录音：Sound Art of Nature（音乐家Masako MUSICA），2024年4月23日上传至YouTube。\n来源：YouTube https://www.youtube.com/watch?v=WYhlpjZrIRw",
  descriptionTranslation: "Water lapping gently against the rocks of the shore at Watari, Fukutsu, Fukuoka Prefecture, the sea murmuring in the distance, now and then a bird faintly. Sound only, with no music or narration.\nThe video is 1 hour long: the same 14 min of sound played over and over, and those 14 min are a 10 min 30 s recording followed by its first 3 min 30 s again. Here are the 10 min 30 s. To play it all night, turn on Repeat (Song) in VIEW OPTIONS. The recording is very soft (−33.6 LUFS); here it is brought to −18.6 LUFS, like the rest of Sleeping, which softens the louder splashes a little, with a 1.5 s fade out at the end. For it at its original level, see 波打ち際のちゃぷちゃぷ優しい水の音（原音）.\nRecording: Sound Art of Nature (the musician Masako MUSICA), uploaded to YouTube on 23 April 2024.\nSource: YouTube, https://www.youtube.com/watch?v=WYhlpjZrIRw",
  // Sound Art of Nature's 1-hour video "【自然環境音】海の波音・波打ち際のちゃぷちゃぷ優しい水の音 ②". Its sound repeats a
  // 14:00 cycle (840.34 s; r 0.97–0.99 between cycles), and each cycle is a 630.25 s recording followed by its first
  // 210.09 s again (r 0.95–0.96). Chapter1.mp3 is 0:00–10:30.25, that recording once, ending where the video itself
  // goes back to its start. Cut from the YouTube Opus audio (251). The source is very quiet (−33.6 LUFS, LRA 14.7):
  // brought to −18.6 LUFS by the rules of scripts/level-loudness (+17.3 dB, the limiter at −1.5 dBFS softening the
  // splashes: by more than 1 dB 7% of the time, more than 3 dB 2.6%), the video's own fade in kept, a 1.5 s fade out
  // added, LAME 128 kb/s, tagged level_loudness. Chapter1.jpg is a 1280×720 frame of the video. Was 音の日 XIV.
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "福岡県福津市 渡",
      titleTranslation: "Watari, Fukutsu, Fukuoka Prefecture",
      voicing: "Sound Art of Nature",
      voicingTranslation: "Sound Art of Nature (Masako MUSICA)",
      description: "YouTube, Sound Art of Nature, 2024-04-23 https://www.youtube.com/watch?v=WYhlpjZrIRw (0:00–10:30)",
      audio: "Chapter1.mp3"
    }
  ]
});
