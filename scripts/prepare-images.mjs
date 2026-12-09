/**
 * Image asset pipeline for the Veyra site.
 *
 * Downloads the openly licensed source photography, crops it consistently,
 * produces responsive AVIF and WebP variants, and generates a small manifest
 * with intrinsic dimensions, blur placeholders and attribution.
 *
 * Run with: node scripts/prepare-images.mjs
 */
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outputDir = path.join(root, 'public', 'images');
const manifestPath = path.join(root, 'src', 'data', 'imageManifest.js');
const creditsPath = path.join(root, 'CREDITS.md');

const sources = [
  // People
  {
    key: 'team-amara-voss', url: 'https://cdn.stocksnap.io/img-thumbs/960w/QRVWBXC99Z.jpg',
    title: 'Female Portrait', creator: 'Matt Moloney', license: 'CC0', source: 'StockSnap',
    alt: 'Portrait of Amara Voss', aspect: 1, widths: [160, 320], position: 'attention',
  },
  {
    key: 'team-julian-park', url: 'https://cdn.stocksnap.io/img-thumbs/960w/IVZBYWKEFM.jpg',
    title: 'Business Man', creator: 'Direct Media', license: 'CC0', source: 'StockSnap',
    alt: 'Portrait of Julian Park', aspect: 1, widths: [160, 320], position: 'attention',
  },
  {
    key: 'team-leila-haddad', url: 'https://cdn.stocksnap.io/img-thumbs/960w/X3M2WEJSPH.jpg',
    title: 'Female Portrait', creator: 'Matt Moloney', license: 'CC0', source: 'StockSnap',
    alt: 'Portrait of Leila Haddad', aspect: 1, widths: [160, 320], position: 'attention',
  },
  {
    key: 'team-theo-mensah', url: 'https://cdn.stocksnap.io/img-thumbs/960w/7BQNRHB6EX.jpg',
    title: 'Business Man', creator: 'Direct Media', license: 'CC0', source: 'StockSnap',
    alt: 'Portrait of Theo Mensah', aspect: 1, widths: [160, 320], position: 'attention',
  },
  {
    key: 'team-sofia-reyes', url: 'https://cdn.stocksnap.io/img-thumbs/960w/NHXNG1PRIY.jpg',
    title: 'Female Portrait', creator: 'Matt Moloney', license: 'CC0', source: 'StockSnap',
    alt: 'Portrait of Sofia Reyes', aspect: 1, widths: [160, 320], position: 'attention',
  },
  {
    key: 'team-ravi-menon', url: 'https://cdn.stocksnap.io/img-thumbs/960w/DAAZROYMQN.jpg',
    title: 'Business Man', creator: 'Direct Media', license: 'CC0', source: 'StockSnap',
    alt: 'Portrait of Ravi Menon', aspect: 1, widths: [160, 320], position: 'attention',
  },
  {
    key: 'team-ingrid-nilsen', url: 'https://cdn.stocksnap.io/img-thumbs/960w/STXDKVUDL5.jpg',
    title: 'Female Portrait', creator: 'Matt Moloney', license: 'CC0', source: 'StockSnap',
    alt: 'Portrait of Ingrid Nilsen', aspect: 1, widths: [160, 320], position: 'attention',
  },
  {
    key: 'team-daniel-okafor', url: 'https://cdn.stocksnap.io/img-thumbs/960w/ZTNVVRFBWS.jpg',
    title: 'Man Portrait', creator: 'Matt Moloney', license: 'CC0', source: 'StockSnap',
    alt: 'Portrait of Daniel Okafor', aspect: 1, widths: [160, 320], position: 'attention',
  },

  // Pages and home
  {
    key: 'page-about', url: 'https://cdn.stocksnap.io/img-thumbs/960w/VQXYE2ZEHC.jpg',
    title: 'Team Meeting', creator: 'Startup Stock Photos', license: 'CC0', source: 'StockSnap',
    landing: 'https://stocksnap.io/photo/team-meeting-VQXYE2ZEHC',
    alt: 'A Veyra team working through a problem together', aspect: 16 / 10, widths: [400, 700, 960],
  },
  {
    key: 'page-careers', url: 'https://cdn.stocksnap.io/img-thumbs/960w/2R1OMUFVO5.jpg',
    title: 'Team Meeting', creator: 'Startup Stock Photos', license: 'CC0', source: 'StockSnap',
    landing: 'https://stocksnap.io/photo/team-meeting-2R1OMUFVO5',
    alt: 'Colleagues collaborating around a table at Veyra', aspect: 16 / 10, widths: [400, 700, 960],
  },
  {
    key: 'page-home-stats', url: 'https://cdn.stocksnap.io/img-thumbs/960w/O6ZKFPOHXN.jpg',
    title: 'Buildings Architecture', creator: 'Matthew Henry', license: 'CC0', source: 'StockSnap',
    landing: 'https://stocksnap.io/photo/buildings-architecture-O6ZKFPOHXN',
    alt: 'Modern city architecture', aspect: 16 / 9, widths: [480, 800, 960],
  },

  // Projects
  {
    key: 'project-meridian-capital', url: 'https://live.staticflickr.com/4096/4783425626_a6af04c6a5_b.jpg',
    title: 'London Skyline', creator: 'davidgsteadman', license: 'Public Domain Mark', source: 'Flickr',
    landing: 'https://www.flickr.com/photos/90949166@N00/4783425626',
    alt: 'London’s financial district skyline', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'project-aster-health', url: 'https://cdn.stocksnap.io/img-thumbs/960w/GSBJXWRSDV.jpg',
    title: 'Doctor Looking', creator: 'EVG Photos', license: 'CC0', source: 'StockSnap',
    alt: 'A clinician reviewing information during a consultation', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'project-noma-retail', url: 'https://cdn.stocksnap.io/img-thumbs/960w/ZN97ZIF3ZU.jpg',
    title: 'Fashion Clothes', creator: 'Hannah Morgan', license: 'CC0', source: 'StockSnap',
    alt: 'A considered fashion retail collection', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'project-gridline-energy', url: 'https://live.staticflickr.com/5670/21922934980_4257bd9101_b.jpg',
    title: 'Solar panel 2', creator: 'iamme ubeyou', license: 'CC0', source: 'Flickr',
    landing: 'https://www.flickr.com/photos/39482237@N07/21922934980',
    alt: 'Rows of solar panels under an open sky', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'project-solace-bank', url: 'https://live.staticflickr.com/7091/7265897942_40f9fa7831_b.jpg',
    title: 'Martins Bank Liverpool', creator: 'Terry Kearney', license: 'CC0', source: 'Flickr',
    landing: 'https://www.flickr.com/photos/24490288@N04/7265897942',
    alt: 'Historic bank architecture in Liverpool', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'project-alto-mobility', url: 'https://cdn.stocksnap.io/img-thumbs/960w/OEP6DXZE7T.jpg',
    title: 'Cars Traffic', creator: 'Nabeel Syed', license: 'CC0', source: 'StockSnap',
    alt: 'Cars moving through a busy city street', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'project-crescent-foundation', url: 'https://live.staticflickr.com/8877/18394024311_e05a0c1f4b_b.jpg',
    title: 'Community volunteers at Project PORTS', creator: 'U.S. Fish and Wildlife Service', license: 'Public Domain Mark', source: 'Flickr',
    landing: 'https://www.flickr.com/photos/43322816@N08/18394024311',
    alt: 'Community volunteers working together outdoors', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'project-halden-industrial', url: 'https://cdn.stocksnap.io/img-thumbs/960w/B144524308.jpg',
    title: 'Industrial Factory', creator: 'Leeroy', license: 'CC0', source: 'StockSnap',
    alt: 'Industrial manufacturing architecture', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'project-northstar-media', url: 'https://cdn.stocksnap.io/img-thumbs/960w/3H21KUXVT4.jpg',
    title: 'Business Newspaper', creator: 'Olu Eletu', license: 'CC0', source: 'StockSnap',
    alt: 'A stack of business newspapers', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'project-lumen-labs', url: 'https://live.staticflickr.com/1506/24290532856_004b730713_b.jpg',
    title: 'Whole-body PET/MRI device', creator: 'National Institutes of Health', license: 'Public Domain Mark', source: 'Flickr',
    landing: 'https://www.flickr.com/photos/132318516@N08/24290532856',
    alt: 'Advanced medical imaging equipment', aspect: 4 / 3, widths: [400, 700, 960],
  },

  // Case studies
  {
    key: 'case-northbridge-decision-engine', url: 'https://live.staticflickr.com/4338/36910566446_5eb86051fa_b.jpg',
    title: 'Modern office building', creator: 'ky0nch3ng', license: 'CC0', source: 'Flickr',
    landing: 'https://www.flickr.com/photos/148714304@N03/36910566446',
    alt: 'A modern financial office building', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'case-atlas-zero-waste', url: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg3NTgwNTgtaW1hZ2Uta3d2eGZ5aTEuanBn.jpg',
    title: 'Logistics warehouse', creator: 'Rawpixel', license: 'CC0', source: 'Rawpixel',
    alt: 'A logistics warehouse with stacked goods', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'case-kinetic-member-experience', url: 'https://cdn.stocksnap.io/img-thumbs/960w/5YUFL6LC0E.jpg',
    title: 'Doctors Hospital', creator: 'Oles kanebckuu', license: 'CC0', source: 'StockSnap',
    alt: 'A hospital care team in a bright clinical setting', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'case-lumen-clinical-ai', url: 'https://cdn.stocksnap.io/img-thumbs/960w/KN1OCKC4Y2.jpg',
    title: 'Male Doctor', creator: 'Direct Media', license: 'CC0', source: 'StockSnap',
    alt: 'A clinician considering a digital recommendation', aspect: 4 / 3, widths: [400, 700, 960],
  },
  {
    key: 'case-solstice-market-speed', url: 'https://cdn.stocksnap.io/img-thumbs/960w/I93PW8NE0F.jpg',
    title: 'Shop Store', creator: 'Mike Petrucci', license: 'CC0', source: 'StockSnap',
    alt: 'A modern retail store interior', aspect: 4 / 3, widths: [400, 700, 960],
  },

  // Journal
  {
    key: 'post-decision-quality-at-scale', url: 'https://cdn.stocksnap.io/img-thumbs/960w/KCIU8RWM09.jpg',
    title: 'Boardroom Business', creator: 'Olu Eletu', license: 'CC0', source: 'StockSnap',
    landing: 'https://stocksnap.io/photo/boardroom-business-KCIU8RWM09',
    alt: 'A boardroom prepared for a decision', aspect: 16 / 10, widths: [400, 700, 960],
  },
  {
    key: 'post-ai-wont-fix-a-broken-operating-model', url: 'https://cdn.stocksnap.io/img-thumbs/960w/HZCASACP3N.jpg',
    title: 'Office Work', creator: 'Charles Forerunner', license: 'CC0', source: 'StockSnap',
    landing: 'https://stocksnap.io/photo/office-work-HZCASACP3N',
    alt: 'A team working together in a modern office', aspect: 16 / 10, widths: [400, 700, 960],
  },
  {
    key: 'post-designing-trust-into-digital-services', url: 'https://live.staticflickr.com/65535/40851099253_2f51f5f179_b.jpg',
    title: 'Woman with smartphone, Moscow', creator: 'Artem Beliaikin', license: 'CC0', source: 'Flickr',
    landing: 'https://www.flickr.com/photos/157635012@N07/40851099253',
    alt: 'A person using a smartphone in the city', aspect: 16 / 10, widths: [400, 700, 960],
  },
  {
    key: 'post-new-economics-of-retention', url: 'https://cdn.stocksnap.io/img-thumbs/960w/JQLWMUC4GD.jpg',
    title: 'Office Work', creator: 'Matt Hoffman', license: 'CC0', source: 'StockSnap',
    landing: 'https://stocksnap.io/photo/office-work-JQLWMUC4GD',
    alt: 'Colleagues discussing work at a desk', aspect: 16 / 10, widths: [400, 700, 960],
  },
  {
    key: 'post-transformation-needs-a-translator', url: 'https://cdn.stocksnap.io/img-thumbs/960w/Q1OSKR7D42.jpg',
    title: 'Business Team', creator: 'Startup Stock Photos', license: 'CC0', source: 'StockSnap',
    landing: 'https://stocksnap.io/photo/business-team-Q1OSKR7D42',
    alt: 'A cross-functional team in conversation', aspect: 16 / 10, widths: [400, 700, 960],
  },
  {
    key: 'post-boardroom-agenda-2027', url: 'https://cdn.stocksnap.io/img-thumbs/960w/GEJ6ML9NHQ.jpg',
    title: 'New York City', creator: 'Anthony Delanoix', license: 'CC0', source: 'StockSnap',
    landing: 'https://stocksnap.io/photo/newyork-city-GEJ6ML9NHQ',
    alt: 'The New York City skyline', aspect: 16 / 10, widths: [400, 700, 960],
  },
];

async function download(url) {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'VeyraSiteBuilder/1.0 (+https://veyra.com)' },
  });
  if (!response.ok) throw new Error(`Could not download ${url}: ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

async function buildImage(source) {
  const original = await download(source.url);
  const metadata = await sharp(original).metadata();
  const maxWidth = Math.min(metadata.width, 1800);
  const height = Math.round(maxWidth / source.aspect);

  let master = sharp(original)
    .rotate()
    .resize({
      width: maxWidth,
      height,
      fit: 'cover',
      position: source.position === 'attention' ? sharp.strategy.attention : 'centre',
    });

  const masterBuffer = await master.png().toBuffer();
  const available = source.widths.filter((width) => width <= maxWidth);
  if (!available.length) available.push(Math.min(400, maxWidth));

  const variants = [];
  for (const width of available) {
    const variantHeight = Math.round(width / source.aspect);
    const resized = sharp(masterBuffer).resize({ width, height: variantHeight, fit: 'cover' });
    const [avif, webp] = await Promise.all([
      resized.clone().avif({ quality: 52, effort: 4 }).toBuffer(),
      resized.clone().webp({ quality: 78, effort: 4 }).toBuffer(),
    ]);
    await Promise.all([
      writeFile(path.join(outputDir, `${source.key}-${width}.avif`), avif),
      writeFile(path.join(outputDir, `${source.key}-${width}.webp`), webp),
    ]);
    variants.push(width);
  }

  const lqipBuffer = await sharp(masterBuffer)
    .resize({ width: 24 })
    .webp({ quality: 35 })
    .toBuffer();

  const largest = available[available.length - 1];
  return {
    key: source.key,
    alt: source.alt,
    width: largest,
    height: Math.round(largest / source.aspect),
    aspect: source.aspect,
    widths: available,
    lqip: `data:image/webp;base64,${lqipBuffer.toString('base64')}`,
    credit: {
      title: source.title,
      creator: source.creator,
      license: source.license,
      source: source.source,
      sourceUrl: source.url,
      landingUrl: source.landing || '',
    },
  };
}

async function createBrandAssets() {
  const ogSource = sources.find((source) => source.key === 'page-home-stats');
  const buffer = await download(ogSource.url);
  const base = await sharp(buffer).resize(1200, 630, { fit: 'cover' }).modulate({ brightness: 0.58, saturation: 0.65 }).toBuffer();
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
      <path d="M75 72h8l5 13 5-13h8l-8 20h-10L75 72Z" fill="#d8f26a"/>
      <circle cx="103" cy="70" r="3" fill="#e9a178"/>
      <text x="122" y="87" fill="#f4f1e7" font-family="Arial, sans-serif" font-size="27" font-weight="700" letter-spacing="-1.5">veyra</text>
      <text x="62" y="472" fill="#f4f1e7" font-family="Georgia, serif" font-size="66" letter-spacing="-3">Clarity for consequential</text>
      <text x="62" y="540" fill="#cbe85f" font-family="Georgia, serif" font-size="66" font-style="italic" letter-spacing="-3">decisions.</text>
      <text x="64" y="592" fill="#aebbb4" font-family="Arial, sans-serif" font-size="14" letter-spacing="3">GLOBAL STRATEGY · DESIGN · TECHNOLOGY</text>
    </svg>
  `);
  await sharp(base).composite([{ input: overlay }]).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(root, 'public', 'og-image.jpg'));

  const favicon = await readFile(path.join(root, 'public', 'favicon.svg'));
  await Promise.all([
    sharp(favicon).resize(192, 192).png().toFile(path.join(root, 'public', 'icon-192.png')),
    sharp(favicon).resize(512, 512).png().toFile(path.join(root, 'public', 'icon-512.png')),
    sharp(favicon).resize(180, 180).png().toFile(path.join(root, 'public', 'apple-touch-icon.png')),
  ]);
}

async function main() {
  await mkdir(outputDir, { recursive: true });
  const manifest = {};
  for (const source of sources) {
    process.stdout.write(`Preparing ${source.key}… `);
    manifest[source.key] = await buildImage(source);
    console.log('done');
  }

  const manifestSource = `// Generated by scripts/prepare-images.mjs. Do not edit by hand.\nexport const imageManifest = ${JSON.stringify(manifest, null, 2)};\n\nexport const getImage = (id) => imageManifest[id] || null;\n`;
  await writeFile(manifestPath, manifestSource);

  const rows = Object.values(manifest).map((image) => {
    const credit = image.credit;
    const sourceLink = credit.landingUrl || credit.sourceUrl;
    return `| \`${image.key}\` | ${credit.title} | ${credit.creator || 'Unknown'} | ${credit.license} | [${credit.source}](${sourceLink}) |`;
  });
  const credits = `# Image credits\n\nAll photography is openly licensed. Team portraits are stock photographs used to represent fictional team members in this demonstration website.\n\n| Asset | Title | Creator | License | Source |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}\n\nImages were sourced through [Openverse](https://openverse.org) and the originating archives listed above, then cropped and optimised for this site. No image is used to imply endorsement by its creator or any person shown.\n`;
  await writeFile(creditsPath, credits);

  await createBrandAssets();
  console.log(`\nPrepared ${Object.keys(manifest).length} images. Manifest: ${path.relative(root, manifestPath)}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
