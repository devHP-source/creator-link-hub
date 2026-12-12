import { STATS_STATUS } from '../hooks/useYouTubeStats.js';
import { getDiscordCardState } from './discord.js';

// What a platform shows and does right now; shared by the mobile pill and the desktop tile.
// count: { value, source } for the live platform while its count is loading or live, else null:
// the 'no count' state (not agreed yet, hidden count, or no data) shows just the name.
// Gated platforms (Discord) get their state from the server, not from site.js.
export function getPlatformItem(platform, { youtubeStats, discordStatus, onDiscordOpen }) {
  const hasCount =
    platform.live &&
    !youtubeStats?.hidden &&
    (youtubeStats?.status === STATS_STATUS.loading || youtubeStats?.status === STATS_STATUS.live);
  const gate = platform.gated ? getDiscordCardState(discordStatus) : null;

  return {
    count: hasCount ? { value: youtubeStats.subscriberCount, source: youtubeStats.status } : null,
    isDisabled: gate ? !gate.clickable : false,
    isMuted: gate?.dimmed ?? false,
    isBadgeLoading: gate?.loading ?? false,
    badgeKey: gate?.badgeKey ?? null,
    onActivate: gate?.clickable ? onDiscordOpen : null,
  };
}
