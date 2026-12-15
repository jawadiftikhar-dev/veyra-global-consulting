/**
 * Builds the responsive image library from the project's original source
 * images. Every asset is processed locally with Sharp; no third-party image
 * downloads are performed here.
 *
 * Run with: npm run images
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceDir = path.join(root, 'assets-src', 'generated');
const outputDir = path.join(root, 'public', 'images');
const manifestPath = path.join(root, 'src', 'data', 'imageManifest.js');

const records = [
  { key: 'team-amara-voss', alt: 'Portrait of Amara Voss', aspect: 1, widths: [160, 320], position: 'attention' },
  { key: 'team-julian-park', alt: 'Portrait of Julian Park', aspect: 1, widths: [160, 320], position: 'attention' },
  { key: 'team-leila-haddad', alt: 'Portrait of Leila Haddad', aspect: 1, widths: [160, 320], position: 'attention' },
  { key: 'team-theo-mensah', alt: 'Portrait of Theo Mensah', aspect: 1, widths: [160, 320], position: 'attention' },
  { key: 'team-sofia-reyes', alt: 'Portrait of Sofia Reyes', aspect: 1, widths: [160, 320], position: 'attention' },
  { key: 'team-ravi-menon', alt: 'Portrait of Ravi Menon', aspect: 1, widths: [160, 320], position: 'attention' },
  { key: 'team-ingrid-nilsen', alt: 'Portrait of Ingrid Nilsen', aspect: 1, widths: [160, 320], position: 'attention' },
  { key: 'team-daniel-okafor', alt: 'Portrait of Daniel Okafor', aspect: 1, widths: [160, 320], position: 'attention' },

  { key: 'page-about', alt: 'The Globalyn team working together in the studio', aspect: 16 / 10, widths: [400, 700, 960] },
  { key: 'page-careers', alt: 'Colleagues collaborating around a table at Globalyn', aspect: 16 / 10, widths: [400, 700, 960] },
  { key: 'page-home-stats', alt: 'Modern city architecture', aspect: 16 / 9, widths: [480, 800, 960] },

  { key: 'project-meridian-capital', alt: 'Islamabad financial district skyline', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'project-aster-health', alt: 'A clinician reviewing information during a consultation', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'project-noma-retail', alt: 'A considered fashion retail collection', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'project-gridline-energy', alt: 'Rows of solar panels under an open sky', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'project-solace-bank', alt: 'Historic bank architecture in Liverpool', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'project-alto-mobility', alt: 'Cars moving through a busy city street', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'project-crescent-foundation', alt: 'Community volunteers working together outdoors', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'project-halden-industrial', alt: 'Industrial manufacturing architecture', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'project-northstar-media', alt: 'A stack of business newspapers', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'project-lumen-labs', alt: 'Advanced medical imaging equipment', aspect: 4 / 3, widths: [400, 700, 960] },

  { key: 'case-northbridge-decision-engine', alt: 'A modern financial office building', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'case-atlas-zero-waste', alt: 'A logistics warehouse with stacked goods', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'case-kinetic-member-experience', alt: 'A hospital care team in a bright clinical setting', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'case-lumen-clinical-ai', alt: 'A clinician considering a digital recommendation', aspect: 4 / 3, widths: [400, 700, 960] },
  { key: 'case-solstice-market-speed', alt: 'A modern retail store interior', aspect: 4 / 3, widths: [400, 700, 960] },

  { key: 'post-decision-quality-at-scale', alt: 'A boardroom prepared for a decision', aspect: 16 / 10, widths: [400, 700, 960] },
  { key: 'post-ai-wont-fix-a-broken-operating-model', alt: 'A team working together in a modern office', aspect: 16 / 10, widths: [400, 700, 960] },
  { key: 'post-designing-trust-into-digital-services', alt: 'A person using a smartphone in the city', aspect: 16 / 10, widths: [400, 700, 960] },
  { key: 'post-new-economics-of-retention', alt: 'Colleagues discussing work at a desk', aspect: 16 / 10, widths: [400, 700, 960] },
  { key: 'post-transformation-needs-a-translator', alt: 'A cross-functional team in conversation', aspect: 16 / 10, widths: [400, 700, 960] },
  { key: 'post-boardroom-agenda-2027', alt: 'The Karachi skyline at blue hour', aspect: 16 / 10, widths: [400, 700, 960] },
];

function findSource(key) {
  for (const extension of ['.png', '.jpg', '.jpeg', '.webp']) {
    const candidate = path.join(sourceDir, `${key}${extension}`);
    if (existsSync(candidate)) return candidate;
  }
  throw new Error(`Missing generated source image for “${key}” in ${sourceDir}`);
}

async function buildImage(record) {
  const sourcePath = findSource(record.key);
  const original = await readFile(sourcePath);
  const metadata = await sharp(original).metadata();
  const maxWidth = Math.min(metadata.width, 1800);
  const height = Math.round(maxWidth / record.aspect);

  const masterBuffer = await sharp(original)
    .rotate()
    .resize({
      width: maxWidth,
      height,
      fit: 'cover',
      position: record.position === 'attention' ? sharp.strategy.attention : 'centre',
    })
    .png()
    .toBuffer();

  const available = record.widths.filter((width) => width <= maxWidth);
  if (!available.length) available.push(Math.min(400, maxWidth));

  for (const width of available) {
    const variantHeight = Math.round(width / record.aspect);
    const resized = sharp(masterBuffer).resize({ width, height: variantHeight, fit: 'cover' });
    const [avif, webp] = await Promise.all([
      resized.clone().avif({ quality: 52, effort: 4 }).toBuffer(),
      resized.clone().webp({ quality: 78, effort: 4 }).toBuffer(),
    ]);
    await Promise.all([
      writeFile(path.join(outputDir, `${record.key}-${width}.avif`), avif),
      writeFile(path.join(outputDir, `${record.key}-${width}.webp`), webp),
    ]);
  }

  const lqipBuffer = await sharp(masterBuffer).resize({ width: 24 }).webp({ quality: 35 }).toBuffer();
  const largest = available[available.length - 1];

  return {
    key: record.key,
    alt: record.alt,
    width: largest,
    height: Math.round(largest / record.aspect),
    aspect: record.aspect,
    widths: available,
    lqip: `data:image/webp;base64,${lqipBuffer.toString('base64')}`,
    credit: {
      creator: 'Jawad Iftikhar',
      license: '© 2026 Jawad Iftikhar',
      source: 'Original project asset',
      sourceUrl: '',
      landingUrl: '',
    },
  };
}

async function createBrandAssets(manifest) {
  const stats = manifest['page-home-stats'];
  const sourcePath = findSource('page-home-stats');
  const original = await readFile(sourcePath);
  const base = await sharp(original)
    .resize(1200, 630, { fit: 'cover' })
    .modulate({ brightness: 0.58, saturation: 0.65 })
    .toBuffer();
  const overlay = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#10241e" stop-opacity="0.92"/>
          <stop offset="1" stop-color="#10241e" stop-opacity="0.38"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#g)"/>
      <rect x="62" y="58" width="46" height="46" rx="13" fill="#10241e" stroke="#f4f1e7" stroke-opacity=".26"/>
      <path d="M95 75A10.8 10.8 0 1 0 96 85H86" stroke="#d8f26a" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M86 85h10" stroke="#d8f26a" stroke-width="4" stroke-linecap="round"/>
      <circle cx="97" cy="70" r="3" fill="#e9a178"/>
      <text x="122" y="87" fill="#f4f1e7" font-family="Arial, sans-serif" font-size="27" font-weight="700" letter-spacing="-1.5">globalyn</text>
      <text x="62" y="472" fill="#f4f1e7" font-family="Georgia, serif" font-size="66" letter-spacing="-3">Clarity for consequential</text>
      <text x="62" y="540" fill="#cbe85f" font-family="Georgia, serif" font-size="66" font-style="italic" letter-spacing="-3">decisions.</text>
      <text x="64" y="592" fill="#aebbb4" font-family="Arial, sans-serif" font-size="14" letter-spacing="3">GLOBAL STRATEGY · DESIGN · TECHNOLOGY</text>
    </svg>
  `);
  await sharp(base)
    .composite([{ input: overlay }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(root, 'public', 'og-image.jpg'));

  const favicon = await readFile(path.join(root, 'public', 'favicon.svg'));
  await Promise.all([
    sharp(favicon).resize(192, 192).png().toFile(path.join(root, 'public', 'icon-192.png')),
    sharp(favicon).resize(512, 512).png().toFile(path.join(root, 'public', 'icon-512.png')),
    sharp(favicon).resize(180, 180).png().toFile(path.join(root, 'public', 'apple-touch-icon.png')),
  ]);
  return stats;
}

async function main() {
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });

  const manifest = {};
  for (const record of records) {
    process.stdout.write(`Preparing ${record.key}… `);
    manifest[record.key] = await buildImage(record);
    console.log('done');
  }

  await createBrandAssets(manifest);
  const manifestSource = `// Generated by scripts/prepare-images.mjs. Do not edit by hand.\nexport const imageManifest = ${JSON.stringify(manifest, null, 2)};\n\nexport const getImage = (id) => imageManifest[id] || null;\n`;
  await writeFile(manifestPath, manifestSource);
  console.log(`\nPrepared ${Object.keys(manifest).length} original images. Manifest: ${path.relative(root, manifestPath)}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
