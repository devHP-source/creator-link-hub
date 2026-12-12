import { getPlatformItem } from '../../config/platformItem.js';
import { STATS_STATUS } from '../../hooks/useYouTubeStats.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import LinkPill from '../link-pill/LinkPill.jsx';
import PlatformBadge from '../platform-badge/PlatformBadge.jsx';
import Skeleton from '../skeleton/Skeleton.jsx';
import SubscriberCount from '../subscriber-count/SubscriberCount.jsx';
import './LinkList.css';

function renderPill(platform, index, item, ref) {
  const { count, isBadgeLoading, badgeKey } = item;
  const hasBadge = isBadgeLoading || badgeKey !== null;

  return (
    <LinkPill
      ref={ref}
      platform={platform}
      revealIndex={index}
      disabled={item.isDisabled}
      muted={item.isMuted}
      badge={hasBadge ? <PlatformBadge isLoading={isBadgeLoading} badgeKey={badgeKey} /> : null}
      meta={count ? <SubscriberCount value={count.value} source={count.source} /> : null}
      onActivate={item.onActivate}
    />
  );
}

// Mobile and tablet view. The skeleton is visual only: the links are local, so the list is not
// marked aria-busy.
export default function LinkList({
  platforms,
  isReady,
  youtubeStats,
  discordStatus,
  onDiscordOpen,
  youtubeLinkRef,
}) {
  const { t } = useTranslation();
  const hasYouTubeData = youtubeStats.status === STATS_STATUS.live && !youtubeStats.hidden;

  return (
    <>
      <ul className="link-list" role="list">
        {platforms.map((platform, index) => (
          <li key={platform.id} className="link-list__item">
            {isReady ? (
              renderPill(
                platform,
                index,
                getPlatformItem(platform, { youtubeStats, discordStatus, onDiscordOpen }),
                platform.live ? youtubeLinkRef : undefined,
              )
            ) : (
              <Skeleton variant="pill" />
            )}
          </li>
        ))}
      </ul>
      {/* Source line below the last pill, only while YouTube API data is shown. */}
      {isReady && hasYouTubeData && (
        <p className="link-list__attribution">{t('youtube.attributionMobile')}</p>
      )}
    </>
  );
}
