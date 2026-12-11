import { useTranslation } from '../../hooks/useTranslation.js';
import BentoTile from '../bento-tile/BentoTile.jsx';
import PlatformBadge from '../platform-badge/PlatformBadge.jsx';
import TileIcon from '../tile-icon/TileIcon.jsx';
import './DiscordTile.css';

// Unlike the mobile pill, an open server also gets a badge here.
export default function DiscordTile({ platform, item }) {
  const { t } = useTranslation();
  const isOpen = item.onActivate !== null;

  return (
    <BentoTile
      className={`discord-tile${item.isMuted ? ' discord-tile--muted' : ''}`}
      isDisabled={item.isDisabled}
      onActivate={item.onActivate}
    >
      <span className="bento-tile__row">
        <TileIcon name={platform.icon} />
        <PlatformBadge
          isLoading={item.isBadgeLoading}
          badgeKey={isOpen ? 'status.open' : item.badgeKey}
          tone={isOpen ? 'open' : null}
        />
      </span>
      <span className="bento-tile__body">
        <span className="bento-tile__title">{platform.label}</span>
        <span className="bento-tile__tagline">{t(`taglines.${platform.id}`)}</span>
      </span>
    </BentoTile>
  );
}
