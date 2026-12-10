/* Work data for OnePageMP3: loaded by app.js from its artist's workFiles list */
/* On this computer only: this folder (local/) is git-ignored, so GitHub Pages never has it and skips the song. The
   channel forbids re-uploading its videos, in whole or in part, so the recording must not be published. */
onePageMp3Work({
  id: "forest-stream",
  title: "Peaceful Birdsong and River Sound",
  titleTranslation: "鸟鸣与溪水声",
  titleSort: "Peaceful Birdsong",
  language: "en",
  translationLanguage: "zh",
  year: 2025,
  thumbnail: "Chapter1.jpg",  // a frame of the video (a single fixed shot)
  thumbnailTitle: "A mountain river in Japan",
  thumbnailPainter: "Forest Atmosphere 4K",
  description: "日本山间一条清澈的河流：潺潺的水声，林中的鸟鸣，没有音乐和旁白（画面看来像上高地的梓川，上传者没有说明地点）。\n原视频长3小时28分，从2小时10分27秒起又从头重复；这里取不重复的前2小时10分27秒，在安静处分成四段，每段约32分钟。想整夜播放，请在VIEW OPTIONS中打开Repeat（Song）。音量调到−18 LUFS，与Sleeping的其他各段相同，每段开头淡入0.3秒，结尾淡出1.5秒。\n只保存在这台电脑上：频道声明禁止转载其视频的全部或部分，所以不发布到网站上。\n录音：Forest Atmosphere 4K，2025年10月1日上传至YouTube。\n来源：YouTube https://www.youtube.com/watch?v=35iaaS4yya0",
  descriptionTranslation: "A clear mountain river in Japan: the murmur of the water and birdsong in the woods, with no music or narration (the scene looks like the Azusa River at Kamikōchi; the uploader does not say where it is).\nThe video is 3 h 28 min long and starts over from the beginning at 2:10:27; here are the first 2 h 10 min 27 s, before it repeats, split at quiet moments into four parts of about 32 minutes. To play it all night, turn on Repeat (Song) in VIEW OPTIONS. Its loudness is −18 LUFS, like the rest of Sleeping, and each part fades in over 0.3 s and out over 1.5 s.\nKept on this computer only: the channel forbids re-uploading its videos, in whole or in part, so it is not published on the website.\nRecording: Forest Atmosphere 4K, uploaded to YouTube on 1 October 2025.\nSource: YouTube, https://www.youtube.com/watch?v=35iaaS4yya0",
  // The video "Best Place to Relax, Peaceful Birdsong, Amazing River Sound, Beautiful Japanese Landscape, ASMR",
  // 3:28:16. From 7826.89 s on it plays its beginning again (r 0.98 throughout, by cross-correlation); some earlier
  // stretches resemble each other at r ≈ 0.9 (the same water with other birdsong, apparently), which are kept.
  // 0:00–2:10:26.89 is split into four movements of 31–34 min, cut at quiet moments (no birdsong in the 2.5 s before
  // and 1.5 s after the cut) near the quarter points: 0 | 1887.42 | 3868.05 | 5898.27 | 7826.89 s (cut by sample count;
  // the parts line up with the former single file at 0.00 ms). Each ChapterN.mp3 is encoded straight from the YouTube
  // Opus audio (251) by the rules of scripts/level-loudness: from −27.4 LUFS (LRA 2.0–2.1) by +9.7 dB to −18.0 LUFS,
  // limiter at −1.5 dBFS, a 0.3 s fade in and a 1.5 s fade out (each part starts and stops in mid-sound), LAME
  // 128 kb/s (29–31 MB), tagged level_loudness.
  // Chapter1.jpg is a 1280×720 frame of the video at 30:00.
  movements: [
    {
      id: "ch1",
      number: "I",
      title: "River with Birdsong, 0:00–31:27",
      titleTranslation: "溪边鸟鸣，0:00–31:27",
      voicing: "Forest Atmosphere 4K",
      voicingTranslation: "Forest Atmosphere 4K",
      description: "YouTube, Forest Atmosphere 4K, 2025-10-01 https://www.youtube.com/watch?v=35iaaS4yya0 (0:00–31:27)",
      audio: "Chapter1.mp3"
    },
    {
      id: "ch2",
      number: "II",
      title: "River with Birdsong, 31:27–1:04:28",
      titleTranslation: "溪边鸟鸣，31:27–1:04:28",
      voicing: "Forest Atmosphere 4K",
      voicingTranslation: "Forest Atmosphere 4K",
      description: "YouTube, Forest Atmosphere 4K, 2025-10-01 https://www.youtube.com/watch?v=35iaaS4yya0 (31:27–1:04:28)",
      audio: "Chapter2.mp3"
    },
    {
      id: "ch3",
      number: "III",
      title: "River with Birdsong, 1:04:28–1:38:18",
      titleTranslation: "溪边鸟鸣，1:04:28–1:38:18",
      voicing: "Forest Atmosphere 4K",
      voicingTranslation: "Forest Atmosphere 4K",
      description: "YouTube, Forest Atmosphere 4K, 2025-10-01 https://www.youtube.com/watch?v=35iaaS4yya0 (1:04:28–1:38:18)",
      audio: "Chapter3.mp3"
    },
    {
      id: "ch4",
      number: "IV",
      title: "River with Birdsong, 1:38:18–2:10:27",
      titleTranslation: "溪边鸟鸣，1:38:18–2:10:27",
      voicing: "Forest Atmosphere 4K",
      voicingTranslation: "Forest Atmosphere 4K",
      description: "YouTube, Forest Atmosphere 4K, 2025-10-01 https://www.youtube.com/watch?v=35iaaS4yya0 (1:38:18–2:10:27)",
      audio: "Chapter4.mp3"
    }
  ]
});
