/**
 * Prerenders every route in the sitemap into static HTML, injects route-level
 * metadata, and inlines critical CSS for the home route.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { PurgeCSS } from 'purgecss';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const siteUrl = (process.env.VITE_SITE_URL || process.env.SITE_URL || 'https://globalyn.jawadiftikhar.com').replace(/\/$/, '');
const base = (process.env.GITHUB_PAGES_BASE || '/').replace(/\/$/, '');
const defaultDescription =
  'Globalyn is an independent global consultancy shaping strategy, digital products and intelligent operations for ambitious organisations.';

const { renderRoute } = await import(pathToFileURL(ssrEntry).href);
const shell = await readFile(path.join(dist, 'index.html'), 'utf8');
const sitemap = await readFile(path.join(root, 'public', 'sitemap.xml'), 'utf8');

const routeSet = new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(match[1]).pathname);
    } catch {
      pathname = '/';
    }
    if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
      pathname = pathname.slice(base.length) || '/';
    }
    return pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  }),
);
routeSet.add('/maintenance');

const escapeHtml = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function upsertMeta(html, attribute, key, content) {
  if (!content) return html;
  const pattern = new RegExp(`<meta[^>]*${attribute}="${key}"[^>]*>`);
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}">`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function upsertCanonical(html, href) {
  const pattern = /<link[^>]*rel="canonical"[^>]*>/;
  const tag = `<link rel="canonical" href="${escapeHtml(href)}">`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function applyMeta(html, meta, route) {
  const fullTitle = meta?.title ? `${meta.title} | Globalyn` : 'Globalyn — Clarity for consequential decisions';
  const description = meta?.description || defaultDescription;
  const type = meta?.type || 'website';
  const pagePath = meta?.path || route;
  const pageUrl = pagePath === '/' ? `${siteUrl}/` : `${siteUrl}${pagePath}`;
  const imagePath = meta?.image || '/og-image.jpg';
  const imageUrl = imagePath.startsWith('http') ? imagePath : `${siteUrl}${imagePath}`;
  const schema =
    meta?.jsonLd || {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: fullTitle,
      description,
      url: pageUrl,
      isPartOf: { '@type': 'WebSite', name: 'Globalyn', url: siteUrl },
    };

  let output = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`);
  output = upsertMeta(output, 'name', 'description', description);
  output = upsertMeta(output, 'name', 'robots', meta?.noIndex ? 'noindex, nofollow' : 'index, follow');
  output = upsertMeta(output, 'property', 'og:title', fullTitle);
  output = upsertMeta(output, 'property', 'og:description', description);
  output = upsertMeta(output, 'property', 'og:type', type);
  output = upsertMeta(output, 'property', 'og:url', pageUrl);
  output = upsertMeta(output, 'property', 'og:image', imageUrl);
  output = upsertMeta(output, 'name', 'twitter:title', fullTitle);
  output = upsertMeta(output, 'name', 'twitter:description', description);
  output = upsertMeta(output, 'name', 'twitter:image', imageUrl);
  if (meta?.publishedTime) output = upsertMeta(output, 'property', 'article:published_time', meta.publishedTime);
  if (meta?.modifiedTime) output = upsertMeta(output, 'property', 'article:modified_time', meta.modifiedTime);
  output = upsertCanonical(output, pageUrl);
  output = output.replace(
    '</head>',
    `    <script type="application/ld+json" id="page-structured-data">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>\n  </head>`,
  );
  return output;
}

const appHtml = {};
const metaByRoute = {};
for (const route of routeSet) {
  const rendered = renderRoute(route);
  appHtml[route] = rendered.html;
  metaByRoute[route] = rendered.meta;
}

const homeRoute = '/';
let homeShell = applyMeta(
  shell.replace('<div id="root"></div>', `<div id="root">${appHtml[homeRoute]}</div>`),
  metaByRoute[homeRoute],
  homeRoute,
);

const stylesheet = shell.match(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/);
if (stylesheet) {
  const relativeAsset = base && stylesheet[1].startsWith(`${base}/`)
    ? stylesheet[1].slice(base.length)
    : stylesheet[1];
  const cssPath = path.join(dist, ...relativeAsset.split('/').filter(Boolean));
  const css = await readFile(cssPath, 'utf8');
  const [{ css: criticalCss }] = await new PurgeCSS().purge({
    content: [{ raw: homeShell, extension: 'html' }],
    css: [{ raw: css }],
    safelist: {
      standard: [
        /^is-/,
        /^has-/,
        /^search-(overlay|dialog|command|results|result|suggestions|shortcut|empty|view-all|close)/,
        /^chat-/,
        /^cookie-/,
        /^mobile-(nav|drawer|backdrop|submenu)/,
        /^mega-/,
        /^nav-(dropdown|item|link|chevron)/,
        /^toast/,
        /^back-to-top$/,
        /^newsletter-success/,
        /^field-error/,
        /^theme-/,
        /^skip-link$/,
      ],
      deep: [/data-theme/],
    },
  });
  const asyncLink = `<link id="full-styles" rel="stylesheet" href="${stylesheet[1]}" media="print">`;
  homeShell = homeShell.replace(
    stylesheet[0],
    `<style>${criticalCss.replace(/<\/style/gi, '<\\/style>')}</style>${asyncLink}`,
  );
}

await Promise.all([
  writeFile(path.join(dist, 'app.html'), shell),
  writeFile(path.join(dist, '404.html'), shell),
  writeFile(path.join(dist, 'index.html'), homeShell),
]);

for (const route of routeSet) {
  if (route === '/') continue;
  const outputDir = path.join(dist, ...route.split('/').filter(Boolean));
  await mkdir(outputDir, { recursive: true });
  const output = applyMeta(
    shell.replace('<div id="root"></div>', `<div id="root">${appHtml[route]}</div>`),
    metaByRoute[route],
    route,
  );
  await writeFile(path.join(outputDir, 'index.html'), output);
}

console.log(`Prerendered ${routeSet.size} routes, inlined home critical CSS and wrote app.html / 404.html fallbacks.`);
