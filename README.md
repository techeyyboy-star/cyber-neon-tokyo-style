# Cyber Neon Tokyo — Free Video Style Template

Rainy neon city, hacker HUD windows, glitch cuts aur neon terminal captions.
Ek ready-made **vertical 1080×1920 reel / Shorts template**, jise aap apni voice aur apne words ke saath use kar sakte ho.

![Cyber Neon Tokyo preview frames](preview/frames.jpg)

▶️ **Demo video:** [preview/demo.mp4](preview/demo.mp4)

---

## Isme kya milta hai

- 🌃 Animated neon city background: rain, buildings, blinking Japanese neon signs, wet street reflections
- 💡 Neon tube text (pink + cyan glow), HUD "app windows", glitch + CRT transitions
- 💬 Word-by-word **neon terminal captions** (spoken word glow karta hai)
- 🔊 Sound effects already placed (glitch, riser, bass impact, typing, click, notification, pop)
- 📘 Full [STYLE-GUIDE.md](STYLE-GUIDE.md): colours, fonts, layout, motion, sound rules

Built with [HyperFrames](https://hyperframes.heygen.com) (HTML + GSAP → MP4).

---

## Kaise use karein (step by step)

### 1. Zaroori cheezein
- [Node.js](https://nodejs.org) 22 ya usse naya
- [FFmpeg](https://ffmpeg.org/download.html) (render ke liye)

### 2. Download karo
```bash
git clone https://github.com/techeyyboy-star/cyber-neon-tokyo-style.git
cd cyber-neon-tokyo-style
```
Ya GitHub pe **Code → Download ZIP** dabao.

### 3. Apni voice daalo
Apni voiceover file ka naam `voice.mp3` rakho aur `assets/` folder mein daal do.
(Demo voice is repo mein nahi hai — har creator apni khud ki voice use kare.)

Agar aapki voice 57 sec se lambi/chhoti hai, to `index.html` mein `<audio id="vo" ...>` ka `data-duration` badal do.

### 4. Preview dekho
```bash
npm run dev
```
Browser mein Studio khulega, wahan video play karke dekh sakte ho.

> **Windows PowerShell mein error aaye** (`running scripts is disabled on this system`)? To `npm` ki jagah `npm.cmd` likho, jaise `npm.cmd run dev`, `npm.cmd run render`.
> Aur command hamesha is project ke folder ke andar chalao (jahan `package.json` hai).

### 5. Apne words aur text badlo
- **Captions:** `tools/gen-captions-neon.mjs` mein word list edit karo (har word ke saath uska start time seconds mein), phir:
  ```bash
  node tools/gen-captions-neon.mjs compositions/captions.html
  ```
- **Screen text:** `compositions/` ki files mein text badlo:
  | File | Kya hai |
  |---|---|
  | `hook.html` | Shuruaat — "HELLO GUYS!" |
  | `promise.html` | Billboards — "NAYE AUR MAZEDAAR VIDEOS" |
  | `question.html` | "?" jo "6" mein glitch hota hai |
  | `steps.html` | Step 01–06 cards |
  | `cta.html` | Subscribe / Like / Comment + end card ("TECHIE" ko apne channel naam se badlo) |
  | `bg.html` | Neon city background |

### 6. Check aur render
```bash
npm run check
npm run render
```
MP4 `renders/` folder mein milegi (≈5 min lagte hain, glow layers zyada hain).

---

## 🤖 Claude Skill — ek line mein install (sabse aasaan)

Ye repo ek **Claude Code skill/plugin** bhi hai. Install karne ke baad bas audio do aur bolo "Neon Tokyo style mein video bana do".

**Claude Code mein ye 2 commands chalao:**
```
/plugin marketplace add techeyyboy-star/cyber-neon-tokyo-style
/plugin install cyber-neon-tokyo@techeyyboy-styles
```

Phir Claude Code restart karo aur likho:
> Cyber Neon Tokyo style mein meri voice `voice.mp3` se ek Shorts video bana do.

Skill khud template copy karega, voice ka transcript banayega, scenes aur captions aapke words pe set karega, aur MP4 render karega.

**Manual install (plugin ke bina):** `skills/cyber-neon-tokyo` folder ko copy karke `~/.claude/skills/` mein daal do (Windows: `C:\Users\<aap>\.claude\skills\`). Template na mile to skill ye repo khud clone kar lega.

---

## AI se banwana hai? (Claude Code / any coding agent)

Is folder ko apne AI coding agent mein kholo aur ye prompt do:

> Is folder mein "Cyber Neon Tokyo" style ka HyperFrames template hai. STYLE-GUIDE.md padho.
> Meri voice `assets/voice.mp3` hai. Iska transcript banao, captions aur sab scenes ka text meri voice ke hisaab se badlo, timings voice se match karo, `npm run check` chalao aur render karo.

---

## Credits & License

- Template code: [MIT License](LICENSE) — free hai, apne videos mein use karo, badlo, share karo.
- Sound effects: [Pixabay Content License](https://pixabay.com/service/license-summary/) — details [assets/sfx/CREDITS.md](assets/sfx/CREDITS.md).
- Fonts (Oswald, JetBrains Mono, Noto Sans JP) HyperFrames ke saath bundled aate hain.

Pasand aaye to ⭐ star de do aur apni video mein credit dena mat bhoolna!
