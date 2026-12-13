import { getPlatformItem } from '../../config/platformItem.js';
import BrandTile from '../brand-tile/BrandTile.jsx';
import DiscordTile from '../discord-tile/DiscordTile.jsx';
import LatestVideoTile from '../latest-video-tile/LatestVideoTile.jsx';
import QrTile from '../qr-tile/QrTile.jsx';
import { STATS_STATUS } from '../../hooks/useYouTubeStats.js';
import Skeleton from '../skeleton/Skeleton.jsx';
import SocialTile from '../social-tile/SocialTile.jsx';
import YouTubeTile from '../youtube-tile/YouTubeTile.jsx';
import './BentoGrid.css';

// Desktop view (1024px and up), in reading and Tab order. Elements are created before isReady
// but only mounted after it, so the skeletons come first on every tile.
export default function BentoGrid({
  brandName,
  bio,
  platforms,
  isReady,
  youtubeStats,
  latestVideo,
  discordStatus,
  onDiscordOpen,
  youtubeLinkRef,
  headingRef = null,
}) {
  const youtube = platforms.find((platform) => platform.live);
  const discord = platforms.find((platform) => platform.gated);
  const socials = platforms.filter((platform) => !platform.live && !platform.gated);
  // Attribution while any YouTube API data is on screen: the count or the latest video.
  const hasYouTubeData =
    (youtubeStats.status === STATS_STATUS.live && !youtubeStats.hidden) ||
    latestVideo.status === 'ready';
  const getItem = (platform) =>
    getPlatformItem(platform, { youtubeStats, discordStatus, onDiscordOpen });

  const slots = [
    {
      id: 'brand',
      size: 'large',
      tile: <BrandTile brandName={brandName} bio={bio} headingRef={headingRef} />,
    },
    {
      id: 'youtube',
      tile: (
        <YouTubeTile
          ref={youtubeLinkRef}
          platform={youtube}
          item={getItem(youtube)}
          hasAttribution={hasYouTubeData}
        />
      ),
    },
    { id: 'discord', tile: <DiscordTile platform={discord} item={getItem(discord)} /> },
    {
      id: 'latest-video',
      size: 'wide',
      isLoading: latestVideo.status === 'loading',
      tile: <LatestVideoTile channel={youtube} video={latestVideo.video} />,
    },
    ...socials.map((platform) => ({
      id: platform.id,
      tile: <SocialTile platform={platform} />,
    })),
    { id: 'qr', tile: <QrTile /> },
  ];

  return (
    <div className="bento-grid">
      {slots.map(({ id, size, isLoading = false, tile }, index) => (
        <div
          key={id}
          className={`bento-grid__slot${size ? ` bento-grid__slot--${size}` : ''}`}
          style={{ '--reveal-index': index }}
        >
          {isReady && !isLoading ? tile : <Skeleton variant="tile" />}
        </div>
      ))}
    </div>
  );
}
