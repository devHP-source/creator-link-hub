export const DISCORD_STATUS = Object.freeze({
  loading: 'loading',
  open: 'open',
  full: 'full',
  comingSoon: 'coming_soon',
});

const SERVER_STATUSES = [DISCORD_STATUS.open, DISCORD_STATUS.full, DISCORD_STATUS.comingSoon];

// An unknown value from the server is treated as "coming soon": visible, not clickable.
export function normalizeDiscordStatus(value) {
  return SERVER_STATUSES.includes(value) ? value : DISCORD_STATUS.comingSoon;
}

// Shared by the mobile pill and the desktop card.
// dimmed: muted label/icon; badgeKey: i18n key of the status badge, or null.
export function getDiscordCardState(status) {
  switch (status) {
    case DISCORD_STATUS.open:
      return { clickable: true, dimmed: false, loading: false, badgeKey: null };
    case DISCORD_STATUS.full:
      return { clickable: false, dimmed: true, loading: false, badgeKey: 'status.full' };
    case DISCORD_STATUS.comingSoon:
      return { clickable: false, dimmed: true, loading: false, badgeKey: 'status.comingSoon' };
    default:
      return { clickable: false, dimmed: false, loading: true, badgeKey: null };
  }
}
