# Move Liu Hai Kan Qiao background pictures

## Ask

move background jpg files from assets/HuaguOpera/LiuHaiKanQiao_ChenShiyi_XiaSiwei to
assets/HuaguOpera/LiuHaiKanQiao_LiZuo_ShenYun

## Answer

Moved with `git mv` (history kept):

| From (ChenShiyi_XiaSiwei) | To (LiZuo_ShenYun) | Used by |
|---|---|---|
| Chapter1-bg.jpg | Chapter1-bg.jpg | I 砍樵 in both recordings |
| Chapter2-bg.jpg | Chapter2-bg.jpg | II 相会 in both recordings |
| Chapter3-bg.jpg | **Chapter4-bg.jpg** | IV 比古调 (Li Zuo) / III 比古调 (Chen Shiyi) |

`Chapter3-bg.jpg` was renamed because LiZuo_ShenYun already has its own `Chapter3-bg.jpg` (III 追赶, Chen Hongshou);
the moved picture is LiZuo's movement IV, so it became `Chapter4-bg.jpg`.

Updated:

- `LiuHaiKanQiao_LiZuo_ShenYun/work.js`: backgrounds now local (`Chapter1-bg.jpg`, `Chapter2-bg.jpg`, `Chapter4-bg.jpg`).
- `LiuHaiKanQiao_ChenShiyi_XiaSiwei/work.js`: backgrounds now `../LiuHaiKanQiao_LiZuo_ShenYun/...`.
- Both `backgrounds.md`: the image credits moved to LiZuo_ShenYun's file (which also had stale `../LiuHaiKanQiao/`
  paths from the folder rename); ChenShiyi_XiaSiwei's file keeps the `work.jpg` credit and points to the other.

`work.jpg` (the thumbnail, not a background) was left in ChenShiyi_XiaSiwei. All image paths in both `work.js` files
checked to exist. Not committed.

## Ask

also move assets/HuaguOpera/LiuHaiKanQiao_ChenShiyi_XiaSiwei/work.jpg to
assets/HuaguOpera/LiuHaiKanQiao_LiZuo_ShenYun

## Answer

Moved with `git mv`. ChenShiyi_XiaSiwei now has no pictures of its own.

- `LiuHaiKanQiao_LiZuo_ShenYun/work.js`: `thumbnail: "work.jpg"`.
- `LiuHaiKanQiao_ChenShiyi_XiaSiwei/work.js`: `thumbnail: "../LiuHaiKanQiao_LiZuo_ShenYun/work.jpg"`.
- `LiuHaiKanQiao_LiZuo_ShenYun/backgrounds.md` now holds all five credits (work.jpg, Chapter1–4-bg.jpg);
  ChenShiyi_XiaSiwei's file lists which of them it uses and links there.

All thumbnail and background paths in both `work.js` files checked to exist. Not committed.
