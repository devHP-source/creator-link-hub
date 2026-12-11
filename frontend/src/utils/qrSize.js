import { QR_SIZE_MAX, QR_SIZE_MIN } from '../config/qr.js';

// "500" → 500, clamped to the allowed range; null when missing or not a number.
export function parseQrSize(value) {
  const size = Number.parseInt(value, 10);
  if (Number.isNaN(size)) return null;
  return Math.min(Math.max(size, QR_SIZE_MIN), QR_SIZE_MAX);
}
