import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/config/site.js';

// Must match the backend CORS allowlist origin (http://localhost:5173). `vite preview` uses it
// too, so the production build can be tested against the local backend.
const DEV_SERVER_PORT = 5173;

const TURNSTILE_ORIGIN = 'https://challenges.cloudflare.com';

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

// Fills the __BRAND_*__ placeholders in index.html from site.js, so brand values live in one place.
function brandHtml() {
  return {
    name: 'brand-html',
    transformIndexHtml: (html) =>
      html
        .replaceAll('__BRAND_NAME__', escapeHtml(site.brandName))
        .replaceAll('__BRAND_DESCRIPTION__', escapeHtml(site.description)),
  };
}

// Same policy as frontend/vercel.json, with the API origin taken from VITE_API_BASE_URL.
// Keep the two in step: vercel.json holds the production API origin.
function buildContentSecurityPolicy(apiOrigin) {
  const api = apiOrigin ? ` ${apiOrigin}` : '';
  return [
    "default-src 'self'",
    `script-src 'self' ${TURNSTILE_ORIGIN}`,
    "style-src 'self'",
    `img-src 'self' data:${api}`,
    `connect-src 'self'${api}`,
    `frame-src ${TURNSTILE_ORIGIN}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; ');
}

// Mirrors the headers in vercel.json, for `npm run build && npm run preview`.
function buildSecurityHeaders(apiOrigin) {
  return {
    'Content-Security-Policy': buildContentSecurityPolicy(apiOrigin),
    'Cross-Origin-Opener-Policy': 'same-origin',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'DENY',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  };
}

function originOf(url) {
  try {
    return new URL(url).origin;
  } catch {
    return '';
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), 'VITE_');

  return {
    plugins: [react(), brandHtml()],
    server: {
      port: DEV_SERVER_PORT,
      strictPort: true,
    },
    preview: {
      port: DEV_SERVER_PORT,
      strictPort: true,
      headers: buildSecurityHeaders(originOf(env.VITE_API_BASE_URL)),
    },
  };
});
