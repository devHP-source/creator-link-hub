const DEFAULT_PORT = 3001;
const NODE_ENVS = ['development', 'production'];

function readString(name) {
  const value = process.env[name];
  return typeof value === 'string' ? value.trim() : '';
}

function isValidUrl(value) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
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

  const clientOrigin = readString('CLIENT_ORIGIN');
  if (!clientOrigin) {
    errors.push('CLIENT_ORIGIN is required (the public frontend URL).');
  } else if (!isValidUrl(clientOrigin)) {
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

  if (errors.length > 0) {
    console.error('Invalid environment configuration:');
    for (const message of errors) console.error(`  - ${message}`);
    process.exit(1);
  }

  return Object.freeze({
    port,
    nodeEnv,
    isProduction: nodeEnv === 'production',
    clientOrigin: new URL(clientOrigin).origin, // normalizes a trailing slash away
    youtubeApiKey,
    youtubeHandle,
  });
}

export const env = loadEnv();
