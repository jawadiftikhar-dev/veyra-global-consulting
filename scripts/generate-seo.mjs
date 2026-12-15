/**
 * Generates the sitemap and RSS feed from the same content that powers the app.
 * Run automatically before production builds.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  caseStudies,
  jobs,
  posts,
  projects,
  services,
} from '../src/data/content.js';

const SITE_URL = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://globalyn.jawadiftikhar.com').replace(/\/$/, '');
const root = process.cwd();
const today = new Date().toISOString().slice(0, 10);

const staticRoutes = [
  ['/', '1.0', 'weekly'],
  ['/about', '0.8', 'monthly'],
  ['/services', '0.9', 'monthly'],
  ['/industries', '0.8', 'monthly'],
  ['/work', '0.9', 'weekly'],
  ['/case-studies', '0.8', 'weekly'],
  ['/pricing', '0.7', 'monthly'],
  ['/team', '0.7', 'monthly'],
  ['/testimonials', '0.6', 'monthly'],
  ['/journal', '0.8', 'weekly'],
  ['/careers', '0.7', 'weekly'],
  ['/contact', '0.8', 'yearly'],
  ['/faq', '0.6', 'monthly'],
  ['/partners', '0.6', 'monthly'],
  ['/resources', '0.7', 'weekly'],
  ['/free-business-website', '0.8', 'monthly'],
  ['/privacy', '0.3', 'yearly'],
  ['/terms', '0.3', 'yearly'],
  ['/cookies', '0.3', 'yearly'],
];

const routes = [
  ...staticRoutes.map(([route, priority, changefreq]) => ({
    route,
    priority,
    changefreq,
    lastmod: today,
  })),
  ...services.map((service) => ({
    route: `/services/${service.slug}`,
    priority: '0.7',
    changefreq: 'monthly',
    lastmod: today,
  })),
  ...projects.map((project) => ({
    route: `/work/${project.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
    lastmod: today,
  })),
  ...caseStudies.map((study) => ({
    route: `/case-studies/${study.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
    lastmod: today,
  })),
  ...posts.map((post) => ({
    route: `/journal/${post.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
    lastmod: post.date,
  })),
  ...jobs.map((job) => ({
    route: `/careers/${job.slug}`,
    priority: '0.5',
    changefreq: 'weekly',
    lastmod: job.posted,
  })),
];

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (item) => `  <url>
    <loc>${SITE_URL}${item.route}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const feedItems = posts
  .slice()
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .map(
    (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/journal/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/journal/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`,
  )
  .join('\n');

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Globalyn Journal</title>
    <link>${SITE_URL}/journal</link>
    <description>Ideas on strategy, technology, design and the craft of deciding well.</description>
    <language>en-GB</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${feedItems}
  </channel>
</rss>
`;

await mkdir(path.join(root, 'public'), { recursive: true });
const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

await Promise.all([
  writeFile(path.join(root, 'public', 'sitemap.xml'), sitemap),
  writeFile(path.join(root, 'public', 'feed.xml'), feed),
  writeFile(path.join(root, 'public', 'robots.txt'), robots),
]);
console.log(`Generated sitemap (${routes.length} URLs), RSS feed (${posts.length} articles) and robots.txt.`);
