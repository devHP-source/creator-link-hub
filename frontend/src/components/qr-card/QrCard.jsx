import { QR_QUIET_ZONE } from '../../config/qr.js';
import { shortSiteUrl } from '../../config/siteUrl.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import QrCode from '../qr-code/QrCode.jsx';
import './QrCard.css';

// size: width of the code in px; null uses the default from tokens.css.
export default function QrCard({ code, logoUrl, size = null }) {
  const { t } = useTranslation();
  const style = { '--qr-card-ratio': (code.size + 2 * QR_QUIET_ZONE) / code.size };
  if (size) style['--qr-size'] = `${size}px`;

  return (
    <div className="qr-card" style={style}>
      <QrCode
        className="qr-card__code"
        code={code}
        label={t('qr.alt', { url: shortSiteUrl })}
        logoUrl={logoUrl}
        hasQuietZone
      />
      <div className="qr-card__text">
        <p className="qr-card__url">{shortSiteUrl}</p>
        <p className="qr-card__hint">{t('qr.cardHint')}</p>
      </div>
    </div>
  );
}
