import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, "assets");
const OUT_PRODUCTS = path.join(ROOT, "public", "images", "products");
const OUT_MACHINERY = path.join(ROOT, "public", "images", "machinery");
const OUT_BRAND = path.join(ROOT, "public", "images", "brand");
const OUT_STUDIO = path.join(ROOT, "public", "images", "studio");

const BRAIN_DIR =
  "C:\\Users\\shivk\\.gemini\\antigravity\\brain\\c06fca86-16b7-49aa-bd08-77baf6b11c16";

for (const dir of [OUT_PRODUCTS, OUT_MACHINERY, OUT_BRAND, OUT_STUDIO]) {
  fs.mkdirSync(dir, { recursive: true });
}

async function sampleLogoPalette() {
  const logoPath = path.join(ASSETS_DIR, "brand", "rk-packaging-logo.webp");
  const { data, info } = await sharp(logoPath).raw().toBuffer({ resolveWithObject: true });

  const px = (x, y) => {
    const i = (y * info.width + x) * info.channels;
    return [data[i], data[i + 1], data[i + 2]];
  };
  const hex = ([r, g, b]) =>
    "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");

  const bg = px(10, 10);
  const goldSample = px(Math.round(info.width * 0.6), Math.round(info.height * 0.3));
  const darkSample = px(Math.round(info.width * 0.56), Math.round(info.height * 0.43));
  console.log("Logo palette sampled:", {
    width: info.width,
    height: info.height,
    background: hex(bg),
    gold: hex(goldSample),
    charcoal: hex(darkSample),
  });

  // Preserve original logo in public/images/brand/ as web-ready WebP
  await sharp(logoPath).webp({ quality: 92 }).toFile(path.join(OUT_BRAND, "rk-packaging-logo.webp"));

  // Create transparent PNG version where background charcoal becomes transparent
  const outBuf = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const r = data[i * info.channels];
    const g = data[i * info.channels + 1];
    const b = data[i * info.channels + 2];
    const dist = Math.hypot(r - bg[0], g - bg[1], b - bg[2]);
    // Smooth alpha ramp so edges stay crisp and anti-aliased
    const alpha = dist < 14 ? 0 : dist > 48 ? 255 : Math.round(((dist - 14) / 34) * 255);
    outBuf[i * 4] = r;
    outBuf[i * 4 + 1] = g;
    outBuf[i * 4 + 2] = b;
    outBuf[i * 4 + 3] = alpha;
  }

  const trimmedLogo = await sharp(outBuf, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim()
    .png()
    .toBuffer();

  await sharp(trimmedLogo)
    .webp({ quality: 94, alphaQuality: 100 })
    .toFile(path.join(OUT_BRAND, "rk-packaging-logo-transparent.webp"));

  // Extract icon-only region (isometric box mark on the left ~35%)
  const iconWidth = Math.round(info.width * 0.35);
  const iconBuf = await sharp(outBuf, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .extract({ left: 0, top: 0, width: iconWidth, height: info.height })
    .png()
    .toBuffer();

  await sharp(iconBuf)
    .trim()
    .resize({ width: 512, height: 512, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(OUT_BRAND, "rk-icon.png"));
}

const PRODUCT_CROPS = [
  {
    file: "cake-board-stock.webp",
    crop: { left: 0, top: 300, width: 1013, height: 980 },
    maxWidth: 1100,
    modulate: { brightness: 1.03, saturation: 0.92 },
  },
  {
    file: "four-gold-round-cake-bases.webp",
    crop: { left: 0, top: 60, width: 1201, height: 1380 },
    maxWidth: 1200,
    modulate: { brightness: 1.02, saturation: 1.04 },
  },
  {
    file: "gold-square-board.webp",
    crop: { left: 115, top: 245, width: 510, height: 500 },
    maxWidth: 1000,
    modulate: { brightness: 1.02, saturation: 1.03 },
  },
  {
    file: "gold-square-cake-base-size-catalogue.webp",
    crop: { left: 100, top: 150, width: 870, height: 775 },
    maxWidth: 1000,
    modulate: { brightness: 1.01, saturation: 0.98 },
  },
  {
    file: "natural-square-board.webp",
    crop: { left: 30, top: 150, width: 805, height: 875 },
    maxWidth: 1000,
    modulate: { brightness: 1.02, saturation: 1.02 },
  },
  {
    file: "open-corrugated-carton.webp",
    crop: { left: 25, top: 235, width: 710, height: 735 },
    maxWidth: 1000,
    modulate: { brightness: 1.02, saturation: 0.96 },
  },
  {
    file: "open-white-paper-cake-box.webp",
    crop: { left: 30, top: 25, width: 1140, height: 1390 },
    maxWidth: 1200,
    modulate: { brightness: 1.03, saturation: 0.95 },
  },
  {
    file: "printed-burger-box.webp",
    crop: { left: 195, top: 530, width: 475, height: 470 },
    maxWidth: 960,
    modulate: { brightness: 1.04, saturation: 1.0 },
  },
  {
    file: "printed-sandwich-box.webp",
    crop: { left: 85, top: 370, width: 770, height: 550 },
    maxWidth: 1000,
    modulate: { brightness: 1.02, saturation: 0.98 },
  },
  {
    file: "round-cake-base-colours.webp",
    crop: { left: 145, top: 30, width: 870, height: 760 },
    maxWidth: 1100,
    modulate: { brightness: 1.03, saturation: 1.02 },
  },
  {
    file: "single-gold-round-cake-base.webp",
    crop: { left: 45, top: 230, width: 835, height: 835 },
    maxWidth: 1000,
    modulate: { brightness: 1.02, saturation: 1.03 },
  },
  {
    file: "white-square-board.webp",
    crop: { left: 95, top: 130, width: 1090, height: 1090 },
    maxWidth: 1100,
    modulate: { brightness: 1.03, saturation: 0.95 },
  },
];

async function prepareProducts() {
  for (const item of PRODUCT_CROPS) {
    const src = path.join(ASSETS_DIR, "products", item.file);
    const dest = path.join(OUT_PRODUCTS, item.file);
    await sharp(src)
      .extract(item.crop)
      .resize({ width: item.maxWidth, withoutEnlargement: true })
      .modulate(item.modulate)
      .webp({ quality: 86, effort: 5 })
      .toFile(dest);
    const meta = await sharp(dest).metadata();
    console.log(`Product: ${item.file} -> ${meta.width}x${meta.height}`);
  }
}

async function prepareMachinery() {
  const dir = path.join(ASSETS_DIR, "machinery");
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".webp")) continue;
    const src = path.join(dir, file);
    const dest = path.join(OUT_MACHINERY, file);
    await sharp(src)
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(dest);
    const meta = await sharp(dest).metadata();
    console.log(`Machinery: ${file} -> ${meta.width}x${meta.height}`);
  }
}

async function prepareStudioImages() {
  if (!fs.existsSync(BRAIN_DIR)) {
    console.log("Brain dir not found, skipping studio copy.");
    return;
  }
  const files = fs.readdirSync(BRAIN_DIR).filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f));
  const mapping = [
    { prefix: "kraft_pizza_boxes_studio_", out: "pizza-box-studio.webp", maxWidth: 1400 },
    { prefix: "takeaway_packaging_studio_", out: "food-packaging-studio.webp", maxWidth: 1400 },
    {
      prefix: "hardware_bath_duplex_cartons_",
      out: "industrial-duplex-boxes-studio.webp",
      maxWidth: 1400,
    },
    { prefix: "corrugated_cartons_studio_", out: "corrugated-cartons-studio.webp", maxWidth: 1400 },
    { prefix: "rk_packaging_hero_bg_", out: "hero-packaging.webp", maxWidth: 1920 },
    { prefix: "bakery_cake_boxes_gold_base_", out: "cake-boxes-editorial.webp", maxWidth: 1400 },
  ];

  const used = new Set();
  for (const rule of mapping) {
    const candidates = files
      .filter((f) => !used.has(f))
      .filter((f) => (rule.prefix ? f.startsWith(rule.prefix) : rule.match.test(f)))
      .sort()
      .reverse();
    if (candidates.length === 0) {
      console.log(`Studio missing for ${rule.out}`);
      continue;
    }
    const chosen = candidates[0];
    used.add(chosen);
    const src = path.join(BRAIN_DIR, chosen);
    const dest = path.join(OUT_STUDIO, rule.out);
    await sharp(src)
      .resize({ width: rule.maxWidth, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 })
      .toFile(dest);
    const meta = await sharp(dest).metadata();
    console.log(`Studio: ${chosen} -> ${rule.out} (${meta.width}x${meta.height})`);
  }
}

await sampleLogoPalette();
await prepareProducts();
await prepareMachinery();
await prepareStudioImages();
console.log("Asset preparation complete!");
