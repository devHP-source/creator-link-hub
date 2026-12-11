// Public address of the site, for the QR code. Kept out of site.js, which vite.config.js also
// loads in Node, where import.meta.env and window do not exist.
export const siteUrl = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(
  /\/+$/,
  '',
);

export const shortSiteUrl = siteUrl.replace(/^https?:\/\//, ''); // as shown to people
