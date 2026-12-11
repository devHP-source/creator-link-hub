import { useTranslation } from '../../hooks/useTranslation.js';
import BentoTile from '../bento-tile/BentoTile.jsx';
import SubscriberCount from '../subscriber-count/SubscriberCount.jsx';
import TileIcon from '../tile-icon/TileIcon.jsx';
import './YouTubeTile.css';

// Screen readers hear "YouTube 11.6K subscribers" (the count brings its own text), so the
// visible label is hidden from them. A hidden count shows just the platform name.
export default function YouTubeTile({ platform, item }) {
  const { t } = useTranslation();
  const { count } = item;

  return (
    <BentoTile className="youtube-tile" href={platform.url}>
      <TileIcon name={platform.icon} />
      {count ? (
        <span className="bento-tile__body">
          <span className="visually-hidden">{platform.label} </span>
          <span className="youtube-tile__count">
            <SubscriberCount value={count.value} source={count.source} />
          </span>
          <span aria-hidden="true">{t('youtube.subscribersLabel')}</span>
        </span>
      ) : (
        <span className="bento-tile__title">{platform.label}</span>
      )}
    </BentoTile>
  );
}
