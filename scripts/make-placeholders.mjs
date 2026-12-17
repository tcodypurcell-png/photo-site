// Generates soft gradient placeholder photos so the layout has something
// to show until real work is added. Safe to delete once you have your own.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const out = new URL("../public/media/photos/", import.meta.url);
await mkdir(out, { recursive: true });

const palettes = [
  ["#3b2a20", "#c98b5a"], ["#0f2a3a", "#7fb2c9"], ["#2a1a33", "#d07a8c"],
  ["#1a2a1a", "#9fc27a"], ["#102030", "#e0c08a"], ["#2b2b2b", "#b0a090"],
];
const sizes = [[2400, 1600], [1600, 2400], [2400, 1350], [2000, 2000]];

for (let i = 1; i <= 12; i++) {
  const [a, b] = palettes[i % palettes.length];
  const [w, h] = sizes[i % sizes.length];
  const cx = 20 + ((i * 37) % 60), cy = 20 + ((i * 53) % 60);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
      <radialGradient id="r" cx="${cx}%" cy="${cy}%" r="55%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect width="100%" height="100%" fill="url(#r)"/>
    <text x="50%" y="50%" fill="#fff" fill-opacity=".35" font-family="sans-serif" font-size="${Math.round(w / 14)}" font-weight="700" text-anchor="middle" dominant-baseline="middle">PLACEHOLDER ${String(i).padStart(2, "0")}</text>
  </svg>`;
  const file = new URL(`placeholder-${String(i).padStart(2, "0")}.jpg`, out);
  await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toFile(file.pathname);
}
console.log("Wrote 12 placeholder photos to public/media/photos/");
