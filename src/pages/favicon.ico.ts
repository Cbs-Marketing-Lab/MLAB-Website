// Classic /favicon.ico for browsers and crawlers that ignore the SVG icon.
// A 48x48 PNG wrapped in an ICO header, rendered from public/favicon.svg at build time.
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

export async function GET() {
  const svg = readFileSync('public/favicon.svg');
  const png = await sharp(svg, { density: 300 }).resize(48, 48).png().toBuffer();
  const head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0); // reserved
  head.writeUInt16LE(1, 2); // type: icon
  head.writeUInt16LE(1, 4); // one image
  head.writeUInt8(48, 6); // width
  head.writeUInt8(48, 7); // height
  head.writeUInt16LE(1, 10); // colour planes
  head.writeUInt16LE(32, 12); // bits per pixel
  head.writeUInt32LE(png.length, 14); // image size
  head.writeUInt32LE(22, 18); // image offset
  return new Response(Buffer.concat([head, png]), { headers: { 'Content-Type': 'image/x-icon' } });
}
