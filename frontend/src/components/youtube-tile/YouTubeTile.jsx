import { useTranslation } from '../../hooks/useTranslation.js';
import BentoTile from '../bento-tile/BentoTile.jsx';
import SubscriberCount from '../subscriber-count/SubscriberCount.jsx';
import TileIcon from '../tile-icon/TileIcon.jsx';
import './YouTubeTile.css';

// Screen readers hear "YouTube 11.6K subscribers" (the count brings its own text), so the
// visible label is hidden from them. A hidden count shows just the platform name.
// hasAttribution: YouTube API data is on screen (count or latest video), so the source is named.
export default function YouTubeTile({ ref = null, platform, item, hasAttribution = false }) {
  const { t } = useTranslation();
  const { count } = item;
  const attribution = hasAttribution ? (
    <span className="youtube-tile__attribution">{t('youtube.attribution')}</span>
  ) : null;

  return (
    <BentoTile ref={ref} className="youtube-tile" href={platform.url}>
      <TileIcon name={platform.icon} />
      {count ? (
        <span className="bento-tile__body">
          <span className="visually-hidden">{platform.label} </span>
          <span className="youtube-tile__count">
            <SubscriberCount value={count.value} source={count.source} />
          </span>
          <span aria-hidden="true">{t('youtube.subscribersLabel')}</span>
          {attribution}
        </span>
      ) : (
        <span className="bento-tile__body">
          <span className="bento-tile__title">{platform.label}</span>
          {attribution}
        </span>
      )}
    </BentoTile>
  );
}
