import { DISCORD_STATUS, getDiscordCardState } from '../../config/discord.js';
import { SKELETON_MIN_MS } from '../../config/timing.js';
import { useMinimumDelay } from '../../hooks/useMinimumDelay.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import LinkPill from '../link-pill/LinkPill.jsx';
import Skeleton from '../skeleton/Skeleton.jsx';
import SubscriberCount from '../subscriber-count/SubscriberCount.jsx';
import './LinkList.css';

// A hidden count shows just the platform name.
function renderLiveCount(platform, youtubeStats) {
  if (!platform.live || !youtubeStats || youtubeStats.hidden) return null;
  return <SubscriberCount value={youtubeStats.subscriberCount} source={youtubeStats.status} />;
}

// Props for a gated pill (Discord): its state comes from the server, not from site.js.
function gatedPillProps(discordStatus, onDiscordOpen, t) {
  const card = getDiscordCardState(discordStatus);
  let badge = null;
  if (card.loading) {
    badge = (
      <>
        <Skeleton variant="badge" />
        <span className="visually-hidden">{t('status.loading')}</span>
      </>
    );
  } else if (card.badgeKey) {
    badge = t(card.badgeKey);
  }

  return {
    disabled: !card.clickable,
    muted: card.dimmed,
    badge,
    onActivate: card.clickable ? onDiscordOpen : null,
  };
}

// The skeleton is visual only: the links are local, so the list is not marked aria-busy.
export default function LinkList({
  platforms,
  youtubeStats = null,
  discordStatus = DISCORD_STATUS.loading,
  onDiscordOpen = null,
}) {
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
              meta={renderLiveCount(platform, youtubeStats)}
              {...(platform.gated ? gatedPillProps(discordStatus, onDiscordOpen, t) : {})}
            />
          ) : (
            <Skeleton variant="pill" />
          )}
        </li>
      ))}
    </ul>
  );
}
