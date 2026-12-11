// Cyber Neon Tokyo captions: dark HUD bar, mono-cap words, spoken word lights in neon.
//
// Usage:
//   node tools/gen-captions-neon.mjs compositions/captions.html                  (built-in demo word list below)
//   node tools/gen-captions-neon.mjs compositions/captions.html words.txt [END] [TOTAL]
//   node tools/gen-captions-neon.mjs compositions/captions.html transcript.json [END] [TOTAL]
//
// words.txt  : same format as the W list below.
// transcript.json : [{ "text": "Hello", "start": 0.14, "end": 0.5, "tint": "p" }, ...]
//                   (output of `npx hyperframes transcribe`; "tint" is optional: "p" pink, "c" cyan;
//                    a "break": true on a word starts a new caption phrase at that word)
// END   : when the last word stops glowing (default: last word end, or 56.88 for the demo list)
// TOTAL : video length in seconds, same as index.html root data-duration (default END + 1.7)
import fs from "node:fs";
const out = process.argv[2];
const src = process.argv[3];
// [word start tint]  tint: p pink, c cyan ; "|" separates words, newline = phrase break
let W = `
Hello 0.14 p|guys 0.66 p|
welcome 1.38|hai 1.72|aap 1.88|sabhi 2.21|ka 2.48|
mere 2.70|naye 2.94 c|YouTube 3.30 p|channel 3.71|par 4.14|
Doston, 5.06|
aaj 6.07|se 6.20|is 6.32|channel 6.58|par 6.92|
aapko 7.20|aise 7.82|aise 8.06|
naye 8.46 c|aur 8.82|mazedaar 9.00 p|
videos 9.59|dekhne 9.93|ko 10.23|milenge 10.30|
jo 10.97|aapke 11.10|bahut 11.57|
kaam 11.81 c|aane 11.95|wale 12.25|hain 12.40|
Lekin 13.14|aap 13.50|soch 13.66|rahe 13.92|honge 14.13|
ki 14.55|aakhir 14.92|is 15.20|channel 15.32|par 15.58|
kis 15.98|tarah 16.10|ka 16.28|content 16.40 p|milega? 16.81|
To 17.62|chaliye 18.15|
main 18.75|aapko 18.95|bataata 19.10|hoon 19.30|
Step 19.97 c|1 20.44 c|
ChatGPT 21.18 p|ke 21.62|secret 22.00 c|codes 22.45 c|
aur 23.02|naye 23.16|naye 23.40|tricks 23.65 p|
Step 24.52 c|2 24.80 c|
AI 25.51 p|tools 25.75 p|ki 26.00|madad 26.15|se 26.50|
shaandaar 26.84|images 27.34 c|
aur 27.70|videos 28.08 c|generate 28.54|karna 28.95|
Step 29.50 c|3 29.97 c|
AI 30.55 p|ki 30.66|madad 30.77|se 31.15|
shaandaar 31.26|video 31.79 c|banana 32.32|
Step 33.22 c|4 33.59 c|
best 34.20|movie 34.40 p|apps 34.67 p|
ke 35.01|baare 35.10|mein 35.30|jaanna 35.46|
Step 36.20 c|5 36.62 c|
modded 37.30 p|version 37.62|apps 37.95|
editing 38.63 c|aur 39.05|
entertainment 39.15 p|apps 39.75|
Step 40.60 c|6 40.97 c|
in 41.56|sab 41.74|ke 41.95|alawa 42.05|bhi 42.50|
bahut 42.96|saare 43.25|mazedaar 43.50 p|
aur 44.18|kaam 44.60|ke 44.80|
technology 44.90 c|content 45.40 c|
To 46.32|doston, 46.42|
agar 47.03|aap 47.25|bhi 47.40|
ye 47.55|sab 47.68|kuch 47.82|
seekhna 48.06 c|chahte 48.36|hain, 48.65|
to 48.90|mere 49.10|YouTube 49.26 p|channel 49.90|ko 50.14|
abhi 50.22|subscribe 50.61 p|kar 51.18|dijiye 51.30|
video 52.15|ko 52.35|like 52.42 p|zaroor 52.90|karna 53.20|
aur 53.67|comment 53.77 c|mein 54.10|
"TECHIE" 54.22 p|likh 54.65|dena 54.87|
Milte 55.79|hain 55.98|
agli 56.10|video 56.35|mein! 56.62|
`;
let END = 56.88;
if (src && src.endsWith(".json")) {
  const tr = JSON.parse(fs.readFileSync(src, "utf8"));
  const arr = Array.isArray(tr) ? tr : (tr.words || []);
  let lines = [], line = [];
  arr.forEach((w, i) => {
    const t = String(w.text ?? w.word ?? "").trim().replace(/\s+/g, "");
    if (!t) return;
    if (w.break && line.length) { lines.push(line); line = []; }
    line.push(`${t} ${(+w.start).toFixed(2)}${w.tint ? " " + w.tint : ""}`);
    if (/[.!?,]$/.test(t)) { lines.push(line); line = []; }
  });
  if (line.length) lines.push(line);
  W = lines.map(l => l.join("|") + "|").join("\n");
  END = +(+arr[arr.length - 1].end).toFixed(2);
} else if (src) {
  W = fs.readFileSync(src, "utf8");
  END = null;
}
if (process.argv[4]) END = +process.argv[4];
if (END == null) { const all = W.trim().split(/[|\n]/).map(s => s.trim()).filter(Boolean); END = +(+all[all.length - 1].split(" ")[1] + 0.6).toFixed(2); }
const TOTAL = process.argv[5] ? +process.argv[5] : (src ? +(END + 1.7).toFixed(2) : 58.6);
const groups = [];
for (const line of W.trim().split("\n")) {
  const words = line.split("|").map(s => s.trim()).filter(Boolean).map(s => {
    const [t, st, tint] = s.split(" ");
    return { t, s: +st, tint };
  });
  let cur = [], len = 0;
  for (const w of words) {
    const add = (cur.length ? 1 : 0) + w.t.length;
    if (cur.length && len + add > 20) { groups.push(cur); cur = []; len = 0; }
    len += (cur.length ? 1 : 0) + w.t.length; cur.push(w);
  }
  if (cur.length) groups.push(cur);
}
const flat = groups.flat();
flat.forEach((w, i) => { w.e = i + 1 < flat.length ? Math.min(flat[i + 1].s, w.s + 0.9) : END; });
let html = "", js = "";
const glow = { p: "0px 0px 6px #ff4fa3, 0px 0px 22px rgba(255,46,136,0.95)", c: "0px 0px 6px #5ff8ff, 0px 0px 22px rgba(0,240,255,0.95)", w: "0px 0px 6px #ffffff, 0px 0px 18px rgba(255,255,255,0.7)" };
const col = { p: "#ff5aa8", c: "#7ffaff", w: "#ffffff" };
groups.forEach((g, gi) => {
  const next = groups[gi + 1];
  const gs = Math.max(0.12, +(g[0].s - 0.08).toFixed(2));
  const last = g[g.length - 1];
  const ge = next ? +(next[0].s - 0.08).toFixed(2) : +(TOTAL - 0.2).toFixed(2);
  const dur = +(Math.min(ge, last.e + 0.5) - gs).toFixed(2);
  html += `    <div id="cg${gi}" class="cap clip" data-start="${gs}" data-duration="${dur}" data-track-index="0"><span class="bar" id="cb${gi}"><i class="br tl"></i><i class="br brr"></i>`;
  js += `  tl.fromTo("#cb${gi}",{opacity:0,x:-14},{opacity:1,x:0,duration:0.16,ease:"power3.out"},${gs.toFixed(2)});\n`;
  g.forEach((w, wi) => {
    const id = `cw${gi}_${wi}`;
    const k = w.tint || "w";
    html += `<span id="${id}" class="w">${w.t}</span>${wi < g.length - 1 ? " " : ""}`;
    js += `  tl.set("#${id}",{opacity:1,color:"${col[k]}",textShadow:"${glow[k]}"},${w.s.toFixed(2)});\n`;
    js += `  tl.set("#${id}",{textShadow:"0px 0px 0px rgba(0,0,0,0), 0px 0px 0px rgba(0,0,0,0)"},${Math.max(w.s + 0.08, w.e).toFixed(2)});\n`;
  });
  html += `</span></div>\n`;
});
const file = `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    .cap { position: absolute; left: 90px; right: 90px; bottom: 690px; text-align: center; }
    .bar { position: relative; display: inline-block; padding: 16px 38px 18px; background: rgba(8,4,22,0.78);
      border-left: 4px solid #00f0ff; white-space: nowrap; font-family: "JetBrains Mono", monospace; font-weight: 800;
      font-size: 50px; line-height: 1.1; text-transform: uppercase; box-shadow: 0 0 40px rgba(0,0,0,0.5); }
    .br { position: absolute; width: 26px; height: 26px; }
    .br.tl { right: -2px; top: -2px; border-top: 3px solid #ff2e88; border-right: 3px solid #ff2e88; }
    .br.brr { right: -2px; bottom: -2px; border-bottom: 3px solid #ff2e88; border-right: 3px solid #ff2e88; }
    .w { font-family: "JetBrains Mono", monospace; font-weight: 800; font-size: 50px; color: #ffffff; opacity: 0.4;
      text-shadow: 0px 0px 0px rgba(0,0,0,0), 0px 0px 0px rgba(0,0,0,0); }
  </style>
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
${html}  </div>
  <script>
  const tl = gsap.timeline({ paused: true });
${js}  window.__timelines["captions"] = tl;
  </script>
</template>
`;
fs.writeFileSync(out, file);
console.log("groups", groups.length, "words", flat.length, "longest", Math.max(...groups.map(g => g.map(w => w.t).join(" ").length)));
