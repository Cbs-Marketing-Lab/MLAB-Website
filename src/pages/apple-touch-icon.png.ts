// Home-screen icon for iOS/Android, rendered from public/favicon.svg at build time.
// Square corners: the OS rounds the icon itself.
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

export async function GET() {
  const svg = readFileSync('public/favicon.svg', 'utf8').replace(/rx="[^"]*"/, 'rx="0"');
  const png = await sharp(Buffer.from(svg), { density: 600 }).resize(180, 180).png().toBuffer();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
}
