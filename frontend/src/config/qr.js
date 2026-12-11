// The one logo switch for the /qr card and its downloads. Set it to false if a phone fails to scan.
export const QR_CARD_HAS_LOGO = true;

// Higher levels survive more damage; H leaves room for the logo on top of the code.
export const QR_ERROR_CORRECTION = Object.freeze({ plain: 'M', withLogo: 'H' });
export const QR_CARD_ERROR_CORRECTION = QR_CARD_HAS_LOGO
  ? QR_ERROR_CORRECTION.withLogo
  : QR_ERROR_CORRECTION.plain;

export const QR_QUIET_ZONE = 4; // empty modules around the code, needed to scan it
export const QR_LOGO_SHARE = 0.2; // logo with its cream ring, as a share of the code width; don't go higher
export const QR_LOGO_IMAGE_SHARE = 0.86; // the picture inside that circle; the rest is the cream ring

// Code width in px for ?size=. The default is --qr-size-default in tokens.css.
export const QR_SIZE_MIN = 200;
export const QR_SIZE_MAX = 800;

export const QR_DOWNLOAD_SIZE = 1024; // px, side of the downloaded image
