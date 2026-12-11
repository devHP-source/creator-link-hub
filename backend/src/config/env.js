const DEFAULT_PORT = 3001;
const NODE_ENVS = ['development', 'production'];
const DISCORD_STATUSES = ['open', 'full', 'coming_soon'];
const DISCORD_INVITE_HOSTS = ['discord.gg', 'discord.com', 'discordapp.com'];
const DEFAULT_TRUST_PROXY_HOPS = 1;
const MAX_TRUST_PROXY_HOPS = 5;
const DEV_TURNSTILE_HOSTNAME = 'localhost';

// Cloudflare's public test secrets (always pass / always fail / token already spent).
const TURNSTILE_TEST_SECRET_PATTERN = /^[123]x0+AA$/;

function readString(name) {
  const value = process.env[name];
  return typeof value === 'string' ? value.trim() : '';
}

function parseUrl(value) {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

function parseBoolean(value) {
  if (value === '' || value === 'false') return false;
  if (value === 'true') return true;
  return null;
}

// Error messages never echo the value: the invite URL is a secret.
function isValidDiscordInvite(value) {
  const url = parseUrl(value);
  return url !== null && url.protocol === 'https:' && DISCORD_INVITE_HOSTS.includes(url.hostname);
}

function loadEnv() {
  const errors = [];

  const rawPort = readString('PORT');
  const port = rawPort === '' ? DEFAULT_PORT : Number(rawPort);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    errors.push('PORT must be an integer between 1 and 65535.');
  }

  const nodeEnv = readString('NODE_ENV') || 'development';
  if (!NODE_ENVS.includes(nodeEnv)) {
    errors.push(`NODE_ENV must be one of: ${NODE_ENVS.join(', ')}.`);
  }
  const isProduction = nodeEnv === 'production';

  const clientOrigin = readString('CLIENT_ORIGIN');
  const clientOriginUrl = parseUrl(clientOrigin);
  if (!clientOrigin) {
    errors.push('CLIENT_ORIGIN is required (the public frontend URL).');
  } else if (!clientOriginUrl) {
    errors.push('CLIENT_ORIGIN must be a valid URL, e.g. https://example.vercel.app.');
  }

  const youtubeApiKey = readString('YOUTUBE_API_KEY');
  if (!youtubeApiKey) {
    errors.push('YOUTUBE_API_KEY is required.');
  }

  const youtubeHandle = readString('YOUTUBE_HANDLE');
  if (!youtubeHandle) {
    errors.push('YOUTUBE_HANDLE is required, e.g. @channelname.');
  } else if (!youtubeHandle.startsWith('@')) {
    errors.push('YOUTUBE_HANDLE must start with "@".');
  }

  const turnstileSecretKey = readString('TURNSTILE_SECRET_KEY');
  if (!turnstileSecretKey) {
    errors.push('TURNSTILE_SECRET_KEY is required.');
  }

  const discordStatus = readString('DISCORD_STATUS');
  if (!DISCORD_STATUSES.includes(discordStatus)) {
    errors.push(`DISCORD_STATUS must be one of: ${DISCORD_STATUSES.join(', ')}.`);
  }

  const discordInviteUrl = readString('DISCORD_INVITE_URL');
  if (discordStatus === 'open' && !discordInviteUrl) {
    errors.push('DISCORD_INVITE_URL is required while DISCORD_STATUS is "open".');
  } else if (discordInviteUrl && !isValidDiscordInvite(discordInviteUrl)) {
    errors.push(
      `DISCORD_INVITE_URL must be an https URL on ${DISCORD_INVITE_HOSTS.join(', ')} (value not shown).`,
    );
  }

  const rawTrustProxyHops = readString('TRUST_PROXY_HOPS');
  const trustProxyHops =
    rawTrustProxyHops === '' ? DEFAULT_TRUST_PROXY_HOPS : Number(rawTrustProxyHops);
  if (
    !Number.isInteger(trustProxyHops) ||
    trustProxyHops < 0 ||
    trustProxyHops > MAX_TRUST_PROXY_HOPS
  ) {
    errors.push(`TRUST_PROXY_HOPS must be an integer between 0 and ${MAX_TRUST_PROXY_HOPS}.`);
  }

  const debugClientIp = parseBoolean(readString('DEBUG_CLIENT_IP'));
  if (debugClientIp === null) {
    errors.push('DEBUG_CLIENT_IP must be "true" or "false".');
  }

  if (errors.length > 0) {
    console.error('Invalid environment configuration:');
    for (const message of errors) console.error(`  - ${message}`);
    process.exit(1);
  }

  // Hostnames a real Turnstile token may be solved on.
  const turnstileHostnames = isProduction
    ? [clientOriginUrl.hostname]
    : [...new Set([clientOriginUrl.hostname, DEV_TURNSTILE_HOSTNAME])];

  return Object.freeze({
    port,
    nodeEnv,
    isProduction,
    clientOrigin: clientOriginUrl.origin, // normalizes a trailing slash away
    youtubeApiKey,
    youtubeHandle,
    turnstileSecretKey,
    turnstileHostnames,
    isTurnstileTestKey: TURNSTILE_TEST_SECRET_PATTERN.test(turnstileSecretKey),
    discordStatus,
    discordInviteUrl: discordStatus === 'open' ? discordInviteUrl : null,
    trustProxyHops,
    debugClientIp,
  });
}

export const env = loadEnv();
