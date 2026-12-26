import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "assets", "brand", "rk-packaging-logo.webp");
const OUT = path.join(ROOT, "public", "images", "brand");

async function buildCleanLogos() {
  const { data, info } = await sharp(SRC)
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Sample exact charcoal background safely away from any 2px edge border
  const sampleAt = (x, y) => {
    const idx = (y * info.width + x) * info.channels;
    return [data[idx], data[idx + 1], data[idx + 2]];
  };
  const bg = sampleAt(25, 25);
  console.log("Source logo:", info.width, "x", info.height, "bg:", bg);

  // Measure alpha per pixel based on color distance from charcoal background; zero out 4px outer border artifacts
  const calcAlpha = (x, y, r, g, b) => {
    if (x < 6 || y < 6 || x > info.width - 7 || y > info.height - 7) return 0;
    const dist = Math.hypot(r - bg[0], g - bg[1], b - bg[2]);
    if (dist <= 18) return 0;
    if (dist >= 62) return 255;
    return Math.round(((dist - 18) / (62 - 18)) * 255);
  };

  // Variant 1: Crisp champagne gold on transparent (for dark ink/charcoal backgrounds)
  const goldBuf = Buffer.alloc(info.width * info.height * 4);
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = y * info.width + x;
      const r = data[i * info.channels];
      const g = data[i * info.channels + 1];
      const b = data[i * info.channels + 2];
      const a = calcAlpha(x, y, r, g, b);
      goldBuf[i * 4] = 204; // #CC
      goldBuf[i * 4 + 1] = 172; // #AC
      goldBuf[i * 4 + 2] = 128; // #80
      goldBuf[i * 4 + 3] = a;
    }
  }

  // Variant 2: Rich charcoal/ink + warm bronze-gold RK plaque on transparent (for warm ivory navbar)
  const lightBuf = Buffer.alloc(info.width * info.height * 4);
  const splitX = Math.round(info.width * 0.39);
  const plaqueBottomY = Math.round(info.height * 0.61);

  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = y * info.width + x;
      const r = data[i * info.channels];
      const g = data[i * info.channels + 1];
      const b = data[i * info.channels + 2];
      const a = calcAlpha(x, y, r, g, b);

      const isPlaque = x > splitX && y < plaqueBottomY;
      if (isPlaque) {
        // Warm antique bronze-gold plaque so RK reads boldly on warm ivory
        lightBuf[i * 4] = 166; // #A6
        lightBuf[i * 4 + 1] = 132; // #84
        lightBuf[i * 4 + 2] = 88; // #58
      } else {
        // Crisp warm charcoal ink for isometric box icon & PACKAGING wordmark
        lightBuf[i * 4] = 28; // #1C
        lightBuf[i * 4 + 1] = 26; // #1A
        lightBuf[i * 4 + 2] = 23; // #17
      }
      lightBuf[i * 4 + 3] = a;
    }
  }

  // Find exact tight bounding box across alpha > 20 so zero padding remains!
  let minX = info.width,
    minY = info.height,
    maxX = 0,
    maxY = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const a = goldBuf[(y * info.width + x) * 4 + 3];
      if (a > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  console.log(`Tight logo bounds: x=${minX}..${maxX}, y=${minY}..${maxY} (${cropW}x${cropH})`);

  // Also check icon-only bounds (left of splitX)
  let iMinX = splitX,
    iMinY = info.height,
    iMaxX = 0,
    iMaxY = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < splitX; x++) {
      const a = goldBuf[(y * info.width + x) * 4 + 3];
      if (a > 24) {
        if (x < iMinX) iMinX = x;
        if (x > iMaxX) iMaxX = x;
        if (y < iMinY) iMinY = y;
        if (y > iMaxY) iMaxY = y;
      }
    }
  }

  // Save crisp lossless PNGs for dark & light surfaces
  await sharp(goldBuf, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, "rk-logo-gold.png"));

  await sharp(lightBuf, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, "rk-logo-dark.png"));

  // Save tight composite preview on ivory and ink so we can visually inspect!
  const logoLightPng = await sharp(path.join(OUT, "rk-logo-dark.png"))
    .resize({ height: 80 })
    .toBuffer();
  await sharp({
    create: { width: 520, height: 140, channels: 4, background: { r: 246, g: 242, b: 236, alpha: 1 } },
  })
    .composite([{ input: logoLightPng, gravity: "center" }])
    .png()
    .toFile(path.join(OUT, "_preview-on-ivory.png"));

  const logoGoldPng = await sharp(path.join(OUT, "rk-logo-gold.png"))
    .resize({ height: 80 })
    .toBuffer();
  await sharp({
    create: { width: 520, height: 140, channels: 4, background: { r: 23, g: 22, b: 20, alpha: 1 } },
  })
    .composite([{ input: logoGoldPng, gravity: "center" }])
    .png()
    .toFile(path.join(OUT, "_preview-on-ink.png"));

  // Also update favicon rk-icon.png tightly
  await sharp(goldBuf, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract({ left: iMinX, top: iMinY, width: iMaxX - iMinX + 1, height: iMaxY - iMinY + 1 })
    .resize({ width: 512, height: 512, fit: "contain", background: { r: 23, g: 22, b: 20, alpha: 0 } })
    .png()
    .toFile(path.join(OUT, "rk-icon.png"));

  console.log("Generated crisp rk-logo-gold.png, rk-logo-dark.png, rk-icon.png!");
}

await buildCleanLogos();
