const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const REQUEST_TIMEOUT_MS = 5 * 1000;
const RETRYABLE_ERROR_CODE = 'internal-error'; // Cloudflare's side failed, the token may still be fine

const VERIFIED = Object.freeze({ ok: true });
const REJECTED = Object.freeze({ ok: false, reason: 'rejected' });
const UNAVAILABLE = Object.freeze({ ok: false, reason: 'unavailable' });

function readErrorCodes(body) {
  const codes = body?.['error-codes'];
  return Array.isArray(codes) ? codes.filter((code) => typeof code === 'string') : [];
}

// skipHostnameCheck: only for Cloudflare's test secrets, which accept any dummy token anyway.
export function createTurnstileService({
  secretKey,
  allowedHostnames,
  skipHostnameCheck = false,
  fetchImpl = globalThis.fetch,
  logger = console,
}) {
  // Resolves to { ok: true } or { ok: false, reason: 'rejected' | 'unavailable' }.
  // Never logs the token or the secret.
  async function verifyToken(token, remoteIp) {
    const form = new URLSearchParams({ secret: secretKey, response: token });
    if (remoteIp) form.set('remoteip', remoteIp);

    let body;
    try {
      const response = await fetchImpl(SITEVERIFY_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: form,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (!response.ok) {
        logger.error(`Turnstile siteverify responded with status ${response.status}`);
        return UNAVAILABLE;
      }
      body = await response.json();
    } catch (error) {
      logger.error(`Turnstile siteverify failed: ${error?.name ?? 'UnknownError'}`);
      return UNAVAILABLE;
    }

    if (body?.success !== true) {
      const codes = readErrorCodes(body);
      logger.warn(`Turnstile token rejected: ${codes.join(', ') || 'no error code'}`);
      return codes.includes(RETRYABLE_ERROR_CODE) ? UNAVAILABLE : REJECTED;
    }

    if (!skipHostnameCheck && !allowedHostnames.includes(body.hostname)) {
      logger.warn('Turnstile token rejected: solved on an unexpected hostname');
      return REJECTED;
    }

    return VERIFIED;
  }

  return { verifyToken };
}
