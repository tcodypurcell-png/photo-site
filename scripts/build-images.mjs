// Turns every photo listed in content/media.json into responsive AVIF + WebP
// files in several widths, plus a tiny blurred preview shown while loading.
//
// Runs automatically before `npm run dev` and `npm run build`.
// Output (git-ignored, regenerated as needed):
//   public/media/_generated/…        resized images
//   src/generated/images.json        sizes + blur previews used by the site
//
// Already-processed photos are skipped unless the original changed, so it's fast.
import sharp from "sharp";
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const MEDIA = path.join(ROOT, "public/media");
const OUT = path.join(MEDIA, "_generated");
const MANIFEST = path.join(ROOT, "src/generated/images.json");
const WIDTHS = [480, 960, 1600, 2400];

const media = JSON.parse(await readFile(path.join(ROOT, "content/media.json"), "utf8"));
const files = new Set([
  ...media.photos.map((p) => p.file),
  ...media.videos.map((v) => v.poster).filter(Boolean),
]);

let previous = {};
try { previous = JSON.parse(await readFile(MANIFEST, "utf8")); } catch {}

await mkdir(OUT, { recursive: true });
await mkdir(path.dirname(MANIFEST), { recursive: true });

const manifest = {};
const missing = [];
let made = 0;

for (const file of files) {
  const src = path.join(MEDIA, file);
  let info;
  try { info = await stat(src); } catch { missing.push(file); continue; }

  const old = previous[file];
  if (old && old.mtime === info.mtimeMs) { manifest[file] = old; continue; }

  const img = sharp(src).rotate(); // .rotate() applies the camera's EXIF orientation
  const { width, height } = await img.metadata().then((m) =>
    (m.orientation ?? 1) >= 5 ? { width: m.height, height: m.width } : m,
  );
  const base = file.replace(/\.[^.]+$/, "").replaceAll("/", "__");
  const widths = WIDTHS.filter((w) => w < width).concat(width > WIDTHS.at(-1) ? [] : [width]);
  const uniq = [...new Set(widths)];

  const variants = [];
  for (const w of uniq) {
    const resized = img.clone().resize({ width: w });
    const avif = `_generated/${base}-${w}.avif`;
    const webp = `_generated/${base}-${w}.webp`;
    await resized.clone().avif({ quality: 55, effort: 4 }).toFile(path.join(MEDIA, avif));
    await resized.clone().webp({ quality: 78 }).toFile(path.join(MEDIA, webp));
    variants.push({ w, h: Math.round((height * w) / width), avif, webp });
  }

  const blur = await img.clone().resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
  manifest[file] = {
    width, height, variants,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
    mtime: info.mtimeMs,
  };
  made++;
  console.log(`  ✓ ${file}`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Images: ${made} processed, ${files.size - made - missing.length} up to date.`);
if (missing.length) {
  console.error(`\n✗ These files are listed in content/media.json but don't exist in public/media/:\n  ${missing.join("\n  ")}\n`);
  process.exit(1);
}
