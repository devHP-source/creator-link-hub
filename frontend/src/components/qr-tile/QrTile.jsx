import { siteUrl } from '../../config/siteUrl.js';
import { useQrCode } from '../../hooks/useQrCode.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import BentoTile from '../bento-tile/BentoTile.jsx';
import Skeleton from '../skeleton/Skeleton.jsx';
import './QrTile.css';

const QUIET_ZONE = 4; // empty modules around the code, needed to scan it

function QrCode({ code, label }) {
  const side = code.size + 2 * QUIET_ZONE;

  return (
    <svg
      className="qr-tile__code"
      viewBox={`0 0 ${code.size} ${code.size}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
    >
      <rect className="qr-tile__paper" x={-QUIET_ZONE} y={-QUIET_ZONE} width={side} height={side} />
      <path className="qr-tile__ink" d={code.path} />
    </svg>
  );
}

// If the generator can't load, the address is shown as text instead.
export default function QrTile() {
  const { t } = useTranslation();
  const { code, hasFailed } = useQrCode(siteUrl);
  const shortUrl = siteUrl.replace(/^https?:\/\//, '');

  return (
    <BentoTile className="qr-tile">
      {code && <QrCode code={code} label={t('qr.alt', { url: shortUrl })} />}
      {!code && !hasFailed && <Skeleton variant="qr" />}
      <div className="qr-tile__text">
        <p className="qr-tile__title">{t('qr.title')}</p>
        <p className="qr-tile__hint">{hasFailed ? shortUrl : t('qr.hint')}</p>
      </div>
    </BentoTile>
  );
}
