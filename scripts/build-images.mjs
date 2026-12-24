import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const output = "public/media/optimized";
const manifestPath = "app/_data/images.generated.json";
const brandImages = ["anuradhapura-guide-mark.png", "xlogica-logo.png"];
const photoWidths = [240, 480, 768, 1200, 1600];
const photos = [];

for (const folder of ["places", "green-village"]) {
  for (const file of (await readdir(join("public", folder))).sort()) {
    if (/\.(?:jpe?g|webp|avif)$/i.test(file)) photos.push(`${folder}/${file}`);
  }
}

await mkdir(output, { recursive: true });
const manifest = {};
let originalBytes = 0;
let optimizedBytes = 0;

for (const file of [...brandImages, ...photos]) {
  const original = await readFile(join("public", file));
  const image = sharp(original);
  const { autoOrient } = await image.metadata();
  const { width, height } = autoOrient;
  const brand = brandImages.includes(file);
  const widths = [...new Set((brand ? [192] : photoWidths).map((size) => Math.min(size, width)))];
  const variants = [];

  for (const size of widths) {
    const bytes = await image.clone().autoOrient().resize({ width: size }).webp({ quality: brand ? 86 : 77 }).toBuffer();
    const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
    const name = `${basename(file, extname(file))}-${size}-${hash}.webp`;
    await writeFile(join(output, name), bytes);
    variants.push({ width: size, url: `/media/optimized/${name}` });
    optimizedBytes += bytes.length;
  }

  manifest[`/${file}`] = { width, height, variants };
  originalBytes += original.length;
}

const result = `${JSON.stringify(manifest)}\n`;
if (await readFile(manifestPath, "utf8").catch(() => "") !== result) {
  await writeFile(manifestPath, result);
}
console.log(`Prepared ${Object.keys(manifest).length} images. Source: ${originalBytes} bytes. All responsive variants: ${optimizedBytes} bytes.`);
