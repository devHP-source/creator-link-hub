/**
 * @typedef {Object} Platform
 * @property {string} id - Stable identifier, also used for i18n keys.
 * @property {string} label - Platform name (proper noun, not translated).
 * @property {string | null} url - Public profile URL; null when the server provides it (gated).
 * @property {string} icon - File name (without .svg) in src/assets/icons/.
 * @property {boolean} [live] - Shows the live subscriber count.
 * @property {boolean} [gated] - Link is unlocked by the server after a Turnstile check.
 */

/**
 * Brand-specific values. Public data only: secrets live in the backend environment.
 * @type {{
 *   brandName: string,
 *   author: string,
 *   contactEmail: string,
 *   fallbackSubscribers: number,
 *   platforms: Platform[]
 * }}
 */
export const site = {
  brandName: 'PauHD Films',
  author: 'Paulo Del Poso',
  contactEmail: 'pauhdfilms.contact@gmail.com',
  fallbackSubscribers: 11600, // shown if the API is slow or down; update by hand occasionally
  platforms: [
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://www.youtube.com/@officialPauHDfilms',
      icon: 'youtube',
      live: true,
    },
    { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@pauhdfilms', icon: 'tiktok' },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/pauhdfilms/',
      icon: 'instagram',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/PauHDfilmsOfficial',
      icon: 'facebook',
    },
    { id: 'discord', label: 'Discord', url: null, icon: 'discord', gated: true }, // URL comes from the server after Turnstile
  ],
};
