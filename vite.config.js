import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { siteConfig } from './src/config.js';

/**
 * Injects the brand and tagline from src/config.js into the static HTML head so
 * the config file stays the single source of truth for both markup and metadata.
 */
function siteMetaPlugin() {
  const tokens = {
    '%SITE_BRAND%': siteConfig.brand,
    '%SITE_TAGLINE%': siteConfig.tagline,
  };

  return {
    name: 'sklassics-site-meta',
    transformIndexHtml(html) {
      return Object.entries(tokens).reduce(
        (output, [token, value]) => output.replaceAll(token, value),
        html,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMetaPlugin()],
  server: {
    port: 5173,
    host: '127.0.0.1',
  },
  preview: {
    port: 4173,
    host: '127.0.0.1',
  },
  build: {
    rolldownOptions: {
      output: {
        // Keep the three animation/scroll runtimes in their own long-lived
        // chunks so the app shell stays small and caching is more effective.
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 30,
            },
            {
              name: 'motion-vendor',
              test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/,
              priority: 20,
            },
            {
              name: 'scroll-vendor',
              test: /node_modules[\\/](gsap|lenis)[\\/]/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
});
