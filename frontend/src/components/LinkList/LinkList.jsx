import { SKELETON_MIN_MS } from '../../config/timing.js';
import { useMinimumDelay } from '../../hooks/useMinimumDelay.js';
import LinkPill from '../LinkPill/LinkPill.jsx';
import Skeleton from '../Skeleton/Skeleton.jsx';
import './LinkList.css';

// Phase 1: gated platforms (Discord) have no server status yet, so they show as disabled.
// Phase 5 replaces this with the status from /api/discord/status.
const GATED_PLACEHOLDER_BADGE = 'Coming Soon';

/**
 * Vertical list of platform pills. Shows pill skeletons for a short minimum,
 * then reveals the pills with a staggered fade-up. Links never wait for the server.
 * The skeleton is a visual effect only: the links are local, nothing is loading,
 * so the list is not marked aria-busy.
 * @param {{ platforms: import('../../config/site.js').Platform[] }} props
 */
export default function LinkList({ platforms }) {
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
              badge={platform.gated ? GATED_PLACEHOLDER_BADGE : null}
            />
          ) : (
            <Skeleton variant="pill" />
          )}
        </li>
      ))}
    </ul>
  );
}
