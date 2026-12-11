import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation.js';
import BentoTile from '../bento-tile/BentoTile.jsx';
import TileIcon from '../tile-icon/TileIcon.jsx';
import './LatestVideoTile.css';

// video: { title, url, thumbnailUrl }, or null when none is available: then the tile is a plain
// link to the channel, so the grid stays full.
export default function LatestVideoTile({ channel, video }) {
  const { t } = useTranslation();
  const [brokenUrl, setBrokenUrl] = useState(null);

  const watchLink = (
    <span className="latest-video-tile__link">
      {t('latestVideo.watch')} <span aria-hidden="true">›</span>
    </span>
  );

  if (!video) {
    return (
      <BentoTile className="latest-video-tile latest-video-tile--fallback" href={channel.url}>
        <TileIcon name={channel.icon} />
        {watchLink}
      </BentoTile>
    );
  }

  const { title, url, thumbnailUrl } = video;

  return (
    <BentoTile className="latest-video-tile" href={url}>
      <span className="latest-video-tile__thumbnail">
        {thumbnailUrl === brokenUrl ? (
          <TileIcon name={channel.icon} />
        ) : (
          <img
            className="latest-video-tile__image"
            src={thumbnailUrl}
            alt=""
            decoding="async"
            onError={() => setBrokenUrl(thumbnailUrl)}
          />
        )}
      </span>
      <span className="latest-video-tile__body">
        <span className="latest-video-tile__heading">
          <span className="latest-video-tile__label">{t('latestVideo.label')}</span>
          <span className="latest-video-tile__title">{title}</span>
        </span>
        {watchLink}
      </span>
    </BentoTile>
  );
}
