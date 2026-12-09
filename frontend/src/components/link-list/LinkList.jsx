import { SKELETON_MIN_MS } from '../../config/timing.js';
import { useMinimumDelay } from '../../hooks/useMinimumDelay.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import LinkPill from '../link-pill/LinkPill.jsx';
import Skeleton from '../skeleton/Skeleton.jsx';
import './LinkList.css';

const GATED_PLACEHOLDER_BADGE_KEY = 'status.comingSoon';

// The skeleton is visual only: the links are local, so the list is not marked aria-busy.
export default function LinkList({ platforms }) {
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
            />
          ) : (
            <Skeleton variant="pill" />
          )}
        </li>
      ))}
    </ul>
  );
}
