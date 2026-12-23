// Generates favicons, iOS (apple-touch-icon) and web app manifest icons into /public.
// Run with: npm run icons
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';
// The brand mark is shared with the logo component (Node strips the TypeScript types).
import { brandColors, mark } from '../src/data/brand.ts';

const outDir = new URL('../public/', import.meta.url);
const size = 512;

/** The mark's shapes on its 48×48 grid. */
const shapes = `
    <circle cx="${mark.fruit.cx}" cy="${mark.fruit.cy}" r="${mark.fruit.r}" fill="${brandColors.paprika}"/>
    <path d="${mark.stem}" fill="none" stroke="${brandColors.olive}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="${mark.leaf}" fill="${brandColors.olive}"/>
    <path d="${mark.letter}" fill="${brandColors.cream}"/>`;

/**
 * @param {object} options
 * @param {string} [options.background] Canvas colour; omit for a transparent background.
 * @param {number} options.scale        Share of the canvas taken by the 48-unit mark.
 */
function svg({ background, scale }) {
  const k = (size * scale) / 48;
  const offset = (size - 48 * k) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  ${background ? `<rect width="${size}" height="${size}" fill="${background}"/>` : ''}
  <g transform="translate(${offset} ${offset}) scale(${k})">${shapes}
  </g>
</svg>
`;
}

// Favicon and "any" icons: the mark on a transparent background, as in the logo.
const favicon = svg({ scale: 1 });
// iOS and maskable icons need an opaque, full-bleed canvas (maskable: content inside the 80% safe zone).
const fullBleed = svg({ background: '#ffffff', scale: 0.78 });
const maskable = svg({ background: '#ffffff', scale: 0.66 });

const png = (source, size) =>
  sharp(Buffer.from(source), { density: 72 * (size / 512) * 4 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

/** Packs PNG images into a single .ico file (PNG-compressed entries). */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const entry = 6 + i * 16;
    header.writeUInt8(size >= 256 ? 0 : size, entry); // width
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1); // height
    header.writeUInt8(0, entry + 2); // palette
    header.writeUInt8(0, entry + 3); // reserved
    header.writeUInt16LE(1, entry + 4); // color planes
    header.writeUInt16LE(32, entry + 6); // bits per pixel
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map(({ data }) => data)]);
}

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map(async (size) => ({ size, data: await png(favicon, size) })));

const files = {
  'favicon.svg': favicon,
  'favicon.ico': ico(icoImages),
  'apple-touch-icon.png': await png(fullBleed, 180),
  'icon-192.png': await png(favicon, 192),
  'icon-512.png': await png(favicon, 512),
  'icon-maskable-512.png': await png(maskable, 512),
};

for (const [name, content] of Object.entries(files)) {
  await writeFile(new URL(name, outDir), content);
  console.log(`✓ public/${name}`);
}
