import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/config/site.js';

// Must match the backend CORS allowlist origin (http://localhost:5173).
const DEV_SERVER_PORT = 5173;

/**
 * Fills brand placeholders in index.html from site.js,
 * so brand values live in one place only.
 * @returns {import('vite').Plugin}
 */
function brandHtml() {
  return {
    name: 'brand-html',
    transformIndexHtml: (html) => html.replaceAll('__BRAND_NAME__', site.brandName),
  };
}

export default defineConfig({
  plugins: [react(), brandHtml()],
  server: {
    port: DEV_SERVER_PORT,
    strictPort: true,
  },
});
