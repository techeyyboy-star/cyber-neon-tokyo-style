---
name: cyber-neon-tokyo
description: Turn a voiceover or script into a vertical 1080x1920 video (YouTube Shorts, Instagram Reels, channel intros) in the "Cyber Neon Tokyo" style - rainy neon city at night, hacker HUD windows, glitch + CRT cuts, neon tube text and neon terminal captions - built with HyperFrames from a ready template. Use when someone asks for "Cyber Neon Tokyo", "neon city Tokyo style", "neon wala style", a cyberpunk / neon / hacker-HUD reel, or to make a video from their audio in this style.
---

# Cyber Neon Tokyo video style

A ready-made HyperFrames template: you copy it, put the person's voice in, retime and rewrite the scenes to their words, and render. Do not build the look from scratch.

## 0. Find the template

The template is the plugin/repo root: **two folders above this skill's folder** (it holds `index.html`, `compositions/`, `tools/`, `assets/sfx/`, `STYLE-GUIDE.md`).

If those files are not there (the skill was copied on its own), get them:

```bash
git clone https://github.com/techeyyboy-star/cyber-neon-tokyo-style.git
```

Read `STYLE-GUIDE.md` from the template before writing anything: palette, fonts, safe area, motion and sound rules all live there. If the `hyperframes` skill is installed, read it too (render contract and CLI).

Needs Node.js 22+ and FFmpeg. On Windows PowerShell use `npm.cmd` / `npx.cmd` if `npm` is blocked by the execution policy.

## 1. Make a new project

Copy the template into a **new folder** next to the person's work (never edit the template itself). Copy: `index.html`, `hyperframes.json`, `package.json`, `compositions/`, `tools/`, `assets/sfx/`, `STYLE-GUIDE.md`, `CLAUDE.md`. Skip `.git`, `preview/`, `skills/`, `.claude-plugin/`.

## 2. Voice in, words out

1. Put the voice at `assets/voice.mp3` (convert other formats with `ffmpeg -i in.wav -c:a libmp3lame -q:a 2 assets/voice.mp3`).
2. Length: `ffprobe -v error -show_entries format=duration -of csv=p=0 assets/voice.mp3`.
3. Word timestamps: `npx hyperframes transcribe assets/voice.mp3 --model small` (add `--language <code>` when known; never a `.en` model for non-English speech - it translates). It writes `transcript.json`.
4. Read the transcript and fix wrong words. For Hindi/Hinglish, captions are written in **Roman Hinglish** (e.g. "aaj se is channel par"), so transliterate Devanagari output, keeping each word's start/end.
5. No voice, only a script? Make a voiceover first (any TTS the person has), then continue.

## 3. Map the speech onto the five scenes

The template's scenes, in order (all are sub-compositions in `compositions/`, placed in `index.html`):

| Scene | What it shows | Put here |
|---|---|---|
| `hook.html` | Big lit neon word on frame 0, a second word flickers on, HUD welcome panel boots | Greeting / hook line |
| `promise.html` | Three neon billboard screens, title in neon, stamp on a key word | What the viewer will get |
| `question.html` | Neon ring, pink "?" glitches into a cyan number, loading bar | The question / tease, then the number of points |
| `steps.html` | Big outline number + neon title + HUD "app window" card per step, 6-segment progress bar | The list / steps / main points |
| `cta.html` | Channel card: SUBSCRIBE, bell, LIKE, comment typing; end card | Call to action and sign-off |

Find in the transcript the time each section starts; those are the scene starts.

- In `index.html`: set each scene's `data-start` / `data-duration` (scenes back-to-back, no gaps), the root, `bg` and `captions` `data-duration` = voice length + ~1.5 s, and `#vo` `data-duration` = voice length.
- Inside each scene, times are **local** (`local t = absolute - scene start`, written in a comment at the top of each timeline). Every beat is commented with the word it lands on, e.g. `// subscribe click (4.46)`. Recompute each beat from the new transcript: local = word start - scene start. The glitch-out at the end of each scene must finish exactly at the scene's duration.
- `steps.html`: the arrays `S` (time of the word "Step N") and `T` (time the topic word lands) drive all six steps; the end of the last step is the `out` value for `i == 5`. Fewer points: remove the extra step blocks and shorten `S`, `T`, `pal`, the `i < 5` checks and the `STEP_0x // 06` labels and progress segments. More than six: split across two videos or merge points; do not shrink the cards.
- Rewrite every on-screen text to the person's words: titles, HUD labels (`// SIGNAL ON`, `STEP_01 // 06`, `name.exe`), the channel name and comment keyword in `cta.html` (replace `TECHIE`), the end card lines. Keep it short: titles 1-3 words, UPPERCASE Oswald.
- Card contents inside steps (terminal, image tiles, editor timeline, cinema, app icons, chips) are illustrations: pick the one that fits each point, change its labels, keep its animation.

## 4. Captions

Add `"tint": "p"` (pink) or `"tint": "c"` (cyan) to 1-2 key words per phrase in `transcript.json`, and `"break": true` on a word to force a new caption phrase. Then:

```bash
node tools/gen-captions-neon.mjs compositions/captions.html transcript.json <END> <TOTAL>
```

`END` = when the last word stops glowing (last word end + ~0.3), `TOTAL` = the root `data-duration`. The tool keeps every caption at most 20 characters on one line.

## 5. Sound effects

Move every `<audio id="sfx-...">` in `index.html` onto the new moments (the id names what each one is for): a short glitch 0.3 s before every scene cut, riser into `impact-bass-2` on the payoff, typing on terminal lines, click on ACCESS GRANTED / RENDER / subscribe, key-press per app icon, notification on the bell, pop on like, glitch + soft bass on the end card. Volumes stay 0.16-0.3 so the voice leads. Delete sfx you no longer need.

## 6. Rules that keep the look

- Content stays in **x 120-880, y 288-1248** (clear of Shorts/Reels buttons); neon signs stay outside that column.
- Neon flicker = a few `opacity` sets over ~0.1 s, never a smooth fade. Cuts = glitch jitter + RGB split, then CRT collapse to a line and power-on from a line.
- Never set `opacity` on an element while another tween on it is still running; no letter-spacing tweens; no `Math.random()` / `Date.now()` (seeded values only).
- Japanese text is decoration only; never needed to understand the video.

## 7. Check, look, render

```bash
npm run check                       # fix every error
npx hyperframes snapshot --at 1,5,15,30,50   # look at the frames you changed
npm run render                      # MP4 lands in renders/ (~5 min per minute of video)
```

Look at the snapshots yourself before rendering: text inside the safe column, captions readable, nothing clipped. Give the person the MP4 path when done.
