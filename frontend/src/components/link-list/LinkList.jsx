import { SKELETON_MIN_MS } from '../../config/timing.js';
import { useMinimumDelay } from '../../hooks/useMinimumDelay.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import LinkPill from '../link-pill/LinkPill.jsx';
import Skeleton from '../skeleton/Skeleton.jsx';
import SubscriberCount from '../subscriber-count/SubscriberCount.jsx';
import './LinkList.css';

const GATED_PLACEHOLDER_BADGE_KEY = 'status.comingSoon';

// A hidden count shows just the platform name.
function renderLiveCount(platform, youtubeStats) {
  if (!platform.live || !youtubeStats || youtubeStats.hidden) return null;
  return <SubscriberCount value={youtubeStats.subscriberCount} source={youtubeStats.status} />;
}

// The skeleton is visual only: the links are local, so the list is not marked aria-busy.
export default function LinkList({ platforms, youtubeStats = null }) {
  const { t } = useTranslation();
  const isReady = useMinimumDelay(SKELETON_MIN_MS);

  return (
    <ul className="link-list" role="list">
      {platforms.map((platform, index) => (
        <li key={platform.id} className="link-list__item">
          {isReady ? (
            <LinkPill
              platform={platform}
              revealIndex={index}
              disabled={Boolean(platform.gated)}
              badge={platform.gated ? t(GATED_PLACEHOLDER_BADGE_KEY) : null}
              meta={renderLiveCount(platform, youtubeStats)}
            />
          ) : (
            <Skeleton variant="pill" />
          )}
        </li>
      ))}
    </ul>
  );
}
