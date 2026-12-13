export const site = {
  brandName: 'PauHD Films',
  author: 'Gideon Paulo Alipio Del Poso',
  bio: 'Vlogs | Gaming | Entertainment | Music | Streamer', // same in every language
  // Search-result snippet (meta description in index.html); English, as the HTML is static.
  description: 'Official links of PauHD Films: YouTube, TikTok, Instagram, Facebook and Discord.',
  contactEmail: 'pauhdfilms.contact@gmail.com',
  termsVersion: '2026-12-11', // "Last updated" date of the Terms; changing it asks visitors to agree again
  platforms: [
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://www.youtube.com/@officialPauHDfilms',
      icon: 'youtube',
      live: true,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      url: 'https://www.tiktok.com/@pauhdfilms',
      icon: 'tiktok',
      streams: true, // "LIVE" label on the desktop tile; does not check whether a stream is on
    },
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
