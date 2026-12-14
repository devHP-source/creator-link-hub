// Public address of the site, for the QR code. Kept out of site.js, which vite.config.js also
// loads in Node, where import.meta.env and window do not exist.

// A value that is not a full URL (e.g. a typo in the Vercel dashboard) falls back to the origin
// instead of breaking the modules that parse it.
function parseSiteUrl(value) {
  const trimmed = value?.replace(/\/+$/, '');
  if (!trimmed) return null;
  try {
    new URL(trimmed);
    return trimmed;
  } catch {
    return null;
  }
}

export const siteUrl = parseSiteUrl(import.meta.env.VITE_SITE_URL) ?? window.location.origin;

export const shortSiteUrl = siteUrl.replace(/^https?:\/\//, ''); // as shown to people
