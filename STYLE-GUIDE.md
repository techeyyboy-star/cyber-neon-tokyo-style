# Cyber Neon Tokyo — video style guide

First made for a Hindi/Hinglish YouTube channel intro (58 s, vertical). See `preview/demo.mp4`.
Source files to copy from: `compositions/` (bg, hook, promise, question, steps, cta, captions). Caption generator: `tools/gen-captions-neon.mjs` (edit the word list, run `node tools/gen-captions-neon.mjs compositions/captions.html`).
Feel: rainy neon night in a futuristic city, hacker HUD, glitchy and energetic. Sister of "Acid Brutalist" and "Glass Aurora", but dark, wet and electric.

## Format
- Vertical 1080×1920, 30 fps.
- Content column **x 120–880, y 288–1248** (safe for YouTube Shorts right-side buttons and Instagram Reels). TikTok's rail is wider still, if that platform matters.
- Main cards 760 px wide (x 120–880), top ≈590, height 460. Captions at the bottom of the band (bottom edge y≈1230).

## Palette
| Role | Value |
|---|---|
| Night ground | `#07040F` (sky gradient `#05030C → #0D0620 → #1D0935 → #06030D`) |
| Neon pink (primary) | `#FF2E88` (text tint `#FF5AA8`, neon text fill `#FFF0F7`) |
| Neon cyan (secondary) | `#00F0FF` (text tint `#7FFAFF`, neon text fill `#EFFEFF`) |
| Amber sign | `#FFC23D` |
| Violet sign | `#9B5CFF` |
| HUD panel | `rgba(8,4,22,0.85–0.9)` with 2px cyan or pink border |
| Dark text on bright fills | `#14061F` |

## Neon text recipe
```css
/* pink tube */ color:#fff0f7; text-shadow: 0 0 4px #fff, 0 0 14px #ff2e88, 0 0 32px #ff2e88, 0 0 70px rgba(255,46,136,.8);
/* cyan tube */ color:#effeff; text-shadow: 0 0 4px #fff, 0 0 14px #00f0ff, 0 0 32px #00f0ff, 0 0 70px rgba(0,240,255,.75);
/* outline step number */ color:transparent; -webkit-text-stroke:4px #ff2e88; filter: drop-shadow(0 0 10px #ff2e88);
/* RGB-split glitch moment */ text-shadow: -10px 0 #00f0ff, 10px 0 #ff2e88;
```

## Type (all bundled, no font files needed)
- Display: **Oswald** 600, UPPERCASE, centred. Hero 210–250 px, titles 70–112 px, end card 170 / 104 px. Pair a light line (300–400) with a neon line.
- HUD labels: **JetBrains Mono** 700, 28 px, letter-spacing 0.12em, cyan or pink, e.g. `// SIGNAL ON`, `STEP_01 // 06`, `chatgpt.exe`.
- Decoration: **Noto Sans JP** 900 katakana/kanji (テック, ネオン, 東京, 未来, ようこそ, またね, ステップ) on signs and HUD corners. Texture only, never needed to understand the video.

## Captions (neon terminal bar)
- Dark bar `rgba(8,4,22,0.78)`, 4px cyan left edge, pink corner brackets top-right and bottom-right.
- JetBrains Mono 800, 50 px, UPPERCASE, max **20 characters** per group (one line).
- Unspoken words white at 40%; the spoken word lights white / pink / cyan with a neon glow, and the glow drops after the word.

## Background world
- Night sky gradient, pink haze near the horizon, cyan haze drifting.
- Two layers of building silhouettes with window grids (CSS repeating gradients), slow parallax drift.
- 4 vertical neon signs (pink, cyan, amber, violet) kept **outside** the content column (left/right edges, or low at y≈1300); each blinks a few times on fixed times.
- Wet street at the bottom with blurred colour reflections.
- Angled rain (2 px streaks, seeded positions, looping), fine scanlines, vignette, and a dark radial behind the centre so text reads.

## Layout patterns
- Hook: frame 0 already shows a big lit neon word (HELLO); the next word flickers on; a HUD panel boots open with the welcome line.
- Billboards: neon-bordered video screens with play icons and progress bars, side ones turned in 3D.
- Question: neon ring with a pink "?" that glitches into a cyan "6", then a loading bar.
- Steps: big outline number left, neon title + mono subtitle right, a HUD "app window" card below (title bar `name.exe` + three dots), 6-segment progress bar under the card. Card contents: terminal typing + ACCESS GRANTED, blurry tiles that sharpen + GENERATING bar, editor timeline with a playhead + RENDER ✓, NOW SHOWING marquee + posters + 4.9 ★ + TOP 10, neon app squircles lighting up on their words, chips + a flickering TECHNOLOGY sign.
- CTA: channel card (neon avatar ring, name, SUBSCRIBE → SUBSCRIBED ✓, bell rings, LIKE fills pink, comment field types the keyword), then the end card "MILTE HAIN / AGLI VIDEO MEIN" with a reminder pill, held ≥2 s.

## Motion
- Transitions are **glitch + CRT**: 2–3 frames of x-jitter and skew with RGB-split text, then the scene collapses to a horizontal line (scaleY → 0.01, scaleX 1.2) with a quick white flash; the next scene powers on from a line (scaleY 0.01 → 1, expo.out, 0.24 s).
- Neon flicker = a few `opacity` sets (0.3 → 1) over ~0.1 s, never a smooth fade.
- Typing = `clipPath inset()` tween with `steps(n)` ease.
- No letter-spacing tweens. Don't set opacity while a tween on the same element is still running (check warns).

## Sound
- Voice is the clock. SFX: short glitch hits (0.4–0.6 s, vol 0.16–0.24) on every cut, riser into a bass impact on the payoff ("? → 6"), typing on terminal lines, clicks on ACCESS GRANTED / RENDER / Subscribe, key-press on each app icon, notification on the bell, pop on Like, glitch + soft bass on the end card.

## Render note
- Many glow layers → about 5 minutes for 58 s, file ≈42 MB.
