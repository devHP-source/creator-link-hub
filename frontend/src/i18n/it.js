export const it = {
  languageToggle: {
    label: 'Lingua',
  },
  linkPill: {
    opensInNewTab: '(si apre in una nuova scheda)',
  },
  taglines: {
    tiktok: 'Dirette e clip',
    instagram: 'Dietro le quinte',
    facebook: 'Novità e aggiornamenti',
    discord: 'Entra nella community',
  },
  status: {
    open: 'Aperto',
    comingSoon: 'In arrivo',
    full: 'Completo',
    loading: 'Caricamento stato',
  },
  youtube: {
    subscribers: 'iscritti',
    subscribersLabel: 'iscritti su YouTube', // under the count on the desktop tile
    attribution: 'Dati di YouTube API Services', // desktop tile, only while YouTube data is shown
    // Mobile, below the last pill: names the count, since it stands away from the pill.
    attributionMobile: 'Numero di iscritti YouTube sono dati di YouTube API Services',
  },
  // Legal microcopy: final wording, never reword. {name} placeholders become links.
  termsNotice: {
    title: 'Dati live da YouTube',
    text: "Per mostrare il numero di iscritti e l'ultimo video, questo sito usa YouTube API Services. Premendo «Accetto» accetti i {terms}, i {youtubeTerms} e l'{privacy}.",
    termsLink: 'Termini di utilizzo',
    youtubeTermsLink: 'Termini di servizio di YouTube',
    privacyLink: 'Informativa privacy',
    note: 'Senza accettare il sito funziona comunque, solo senza i dati di YouTube.',
    agree: 'Accetto',
    notNow: 'Non ora',
  },
  footer: {
    line: '© {year} {brand} · {privacy} · {terms}',
    privacyLink: 'Privacy e cookie',
    termsLink: 'Termini di utilizzo',
    youtubeTermsLink: 'Termini di servizio di YouTube',
  },
  legalPage: {
    back: 'Torna ai link',
  },
  latestVideo: {
    label: 'Ultimo video',
    watch: 'Guarda su YouTube',
  },
  live: {
    label: 'LIVE',
  },
  qr: {
    title: 'Apri sul telefono',
    hint: 'Inquadra il codice QR',
    alt: 'Codice QR di {url}',
    cardHint: 'Fai uno screenshot e scansiona', // under the code on the /qr card
    downloadSvg: 'Scarica SVG',
    downloadPng: 'Scarica PNG',
    downloadFailed: 'Download non riuscito. Riprova.',
    failed: 'Il codice QR non si è caricato. Ricarica la pagina.',
  },
  discordModal: {
    title: 'Discord ufficiale di {brand}',
    // Step 1 and the line under the widget are legal microcopy: never reword.
    consentText:
      "Per proteggere l'invito dai bot usiamo una verifica di sicurezza di Cloudflare. La verifica elabora il tuo indirizzo IP e alcuni segnali del browser e salva un piccolo identificativo nel tuo browser.",
    continue: 'Continua',
    privacyLink: 'Privacy e cookie',
    alternative: "Preferisci di no? Scrivi a {email} per ricevere l'invito.",
    securityCheck: 'Verifica di sicurezza di Cloudflare · {privacy}',
    opensIn: 'Si apre discord.gg in una nuova scheda.',
    close: 'Chiudi',
    join: 'Unisciti al Discord',
    checking: 'Verifica in corso…',
    waking: 'Avvio del server in corso. Può richiedere fino a un minuto.',
    verified: 'Verifica completata. Ora puoi entrare.',
    failed: 'Verifica non riuscita. Riprova.',
    unavailable: 'Server non raggiungibile. Riprova tra un minuto.',
    tooManyAttempts: 'Troppi tentativi. Riprova tra qualche minuto.',
    tryAgain: 'Riprova',
  },
};
