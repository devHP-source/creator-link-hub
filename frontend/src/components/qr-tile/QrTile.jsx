import { shortSiteUrl, siteUrl } from '../../config/siteUrl.js';
import { useQrCode } from '../../hooks/useQrCode.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import BentoTile from '../bento-tile/BentoTile.jsx';
import QrCode from '../qr-code/QrCode.jsx';
import Skeleton from '../skeleton/Skeleton.jsx';
import './QrTile.css';

// If the generator can't load, the address is shown as text instead.
export default function QrTile() {
  const { t } = useTranslation();
  const { code, hasFailed } = useQrCode(siteUrl);

  return (
    <BentoTile className="qr-tile">
      {code && (
        <QrCode className="qr-tile__code" code={code} label={t('qr.alt', { url: shortSiteUrl })} />
      )}
      {!code && !hasFailed && <Skeleton variant="qr" />}
      <div className="qr-tile__text">
        <p className="qr-tile__title">{t('qr.title')}</p>
        <p className="qr-tile__hint">{hasFailed ? shortSiteUrl : t('qr.hint')}</p>
      </div>
    </BentoTile>
  );
}
