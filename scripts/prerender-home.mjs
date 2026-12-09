/**
 * Injects the build-time home render into the client shell and preserves an
 * empty app.html fallback for every other client-side route.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { PurgeCSS } from 'purgecss';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const { renderHome } = await import(pathToFileURL(ssrEntry).href);
const shell = await readFile(path.join(dist, 'index.html'), 'utf8');
const appHtml = renderHome();

// Inline only the CSS the prerendered home actually uses. The complete
// stylesheet then loads at low priority for client-side navigation, so first
// paint never waits on a second render-blocking request.
const stylesheet = shell.match(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/);
let homeShell = shell.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

if (stylesheet) {
  const base = (process.env.GITHUB_PAGES_BASE || '/').replace(/\/$/, '');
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

console.log('Prerendered the home route, inlined critical CSS and wrote app.html / 404.html fallbacks.');
