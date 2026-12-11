import { QR_LOGO_IMAGE_SHARE, QR_LOGO_SHARE } from '../config/qr.js';

// Where the center logo goes, in modules. Shared by the page and the downloaded files.
export function getQrLogo(codeSize) {
  const ringRadius = (codeSize * QR_LOGO_SHARE) / 2;
  return { center: codeSize / 2, ringRadius, imageRadius: ringRadius * QR_LOGO_IMAGE_SHARE };
}
