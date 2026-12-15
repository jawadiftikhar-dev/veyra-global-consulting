import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Fonts are discovered only after the render-blocking stylesheet arrives.
 * Preloading the critical Latin faces lets them download in parallel with CSS
 * and the entry script instead of extending the critical request chain.
 */
function preloadCriticalFonts() {
  let base = '/';
  return {
    name: 'globalyn-preload-critical-fonts',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      base = config.base.endsWith('/') ? config.base : `${config.base}/`;
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const bundle = context.bundle;
        if (!bundle) return html;
        const critical = Object.keys(bundle).filter(
          (file) =>
            file.endsWith('.woff2') &&
            /(manrope|newsreader)-latin-/.test(file),
        );
        if (!critical.length) return html;
        const tags = critical
          .map(
            (file) =>
              `<link rel="preload" href="${base}${file}" as="font" type="font/woff2" crossorigin>`,
          )
          .join('\n    ');
        return html.replace('</head>', `    ${tags}\n  </head>`);
      },
    },
  };
}

export default defineConfig({
  base: process.env.GITHUB_PAGES_BASE || '/',
  plugins: [react(), preloadCriticalFonts()],
  server: {
    port: 5173,
  },
});
