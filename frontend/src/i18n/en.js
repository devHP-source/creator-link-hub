export const en = {
  languageToggle: {
    label: 'Language',
  },
  linkPill: {
    opensInNewTab: '(opens in a new tab)',
  },
  taglines: {
    tiktok: 'Streams and Clips',
    instagram: 'Behind the scenes',
    facebook: 'News and updates',
    discord: 'Join the community',
  },
  status: {
    open: 'Open',
    comingSoon: 'Coming Soon',
    full: 'Full',
    loading: 'Loading status',
  },
  youtube: {
    subscribers: 'subscribers',
    subscribersLabel: 'YouTube subscribers', // under the count on the desktop tile
    attribution: 'Data from YouTube API Services', // desktop tile, only while YouTube data is shown
    // Mobile, below the last pill: names the count, since it stands away from the pill.
    attributionMobile: 'YouTube subscriber count are data from YouTube API Services',
  },
  // Legal microcopy: final wording, never reword. {name} placeholders become links.
  termsNotice: {
    title: 'Live data from YouTube',
    text: 'To show the subscriber count and the latest video, this site uses YouTube API Services. By pressing "Agree" you agree to the {terms}, the {youtubeTerms} and the {privacy}.',
    termsLink: 'Terms of Use',
    youtubeTermsLink: 'YouTube Terms of Service',
    privacyLink: 'Privacy Policy',
    note: 'Without agreeing, the site still works, just without YouTube data.',
    agree: 'Agree',
    notNow: 'Not Now',
  },
  footer: {
    line: '© {year} {brand} · {privacy} · {terms}',
    privacyLink: 'Privacy & Cookies',
    termsLink: 'Terms of Use',
    youtubeTermsLink: 'YouTube Terms of Service',
  },
  legalPage: {
    back: 'Back to links',
  },
  latestVideo: {
    label: 'Latest video',
    watch: 'Watch on YouTube',
  },
  live: {
    label: 'LIVE',
  },
  qr: {
    title: 'Open on your phone',
    hint: 'Scan with your camera',
    alt: 'QR code for {url}',
    cardHint: 'Screenshot & scan', // under the code on the /qr card
    downloadSvg: 'Download SVG',
    downloadPng: 'Download PNG',
    downloadFailed: 'Download failed. Try again.',
    failed: 'The QR code didn’t load. Reload the page.',
  },
  discordModal: {
    title: 'Official {brand} Discord',
    // Step 1 and the line under the widget are legal microcopy: never reword.
    consentText:
      'To protect the invite from bots, we use a security check by Cloudflare. The check processes your IP address and some browser signals and saves a small identifier in your browser.',
    continue: 'Continue',
    privacyLink: 'Privacy & Cookies',
    alternative: 'Prefer not to? Email {email} to get the invite.',
    securityCheck: 'Security check by Cloudflare · {privacy}',
    opensIn: 'Opens discord.gg in a new tab.',
    close: 'Close',
    join: 'Join Discord',
    checking: 'Checking…',
    waking: 'Waking up the server. This can take up to a minute.',
    verified: 'Verified. You can join now.',
    failed: 'Verification failed. Try again.',
    unavailable: 'Couldn’t reach the server. Try again in a minute.',
    tooManyAttempts: 'Too many attempts. Try again in a few minutes.',
    tryAgain: 'Try Again',
  },
};
