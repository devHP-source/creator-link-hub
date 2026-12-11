import { useTranslation } from '../../hooks/useTranslation.js';
import BentoTile from '../bento-tile/BentoTile.jsx';
import TileIcon from '../tile-icon/TileIcon.jsx';
import './SocialTile.css';

export default function SocialTile({ platform }) {
  const { t } = useTranslation();

  return (
    <BentoTile className="social-tile" href={platform.url}>
      <span className="bento-tile__row">
        <TileIcon name={platform.icon} />
        {platform.streams && <span className="social-tile__live">{t('live.label')}</span>}
      </span>
      <span className="bento-tile__body">
        <span className="bento-tile__title">{platform.label}</span>
        <span className="bento-tile__tagline">{t(`taglines.${platform.id}`)}</span>
      </span>
    </BentoTile>
  );
}
