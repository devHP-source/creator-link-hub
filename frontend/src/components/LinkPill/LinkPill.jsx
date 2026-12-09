import { getIconUrl } from '../../assets/icons/index.js';
import StatusBadge from '../StatusBadge/StatusBadge.jsx';
import './LinkPill.css';

function Chevron() {
  return (
    <svg
      className="link-pill__chevron"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/**
 * Full-width pill for one platform: icon left, label centered, chevron (or badge) right.
 * Renders an external link when enabled, or an inert aria-disabled button when disabled,
 * so it stays reachable by keyboard and screen readers hear the badge text.
 *
 * @param {{
 *   platform: import('../../config/site.js').Platform,
 *   revealIndex?: number,
 *   disabled?: boolean,
 *   badge?: string | null
 * }} props
 */
export default function LinkPill({ platform, revealIndex = 0, disabled = false, badge = null }) {
  const iconUrl = getIconUrl(platform.icon);
  const isDisabled = disabled || !platform.url;

  const content = (
    <span className="link-pill__body">
      <span
        className="link-pill__icon"
        style={iconUrl ? { '--icon-url': `url("${iconUrl}")` } : undefined}
        aria-hidden="true"
      />
      <span className="link-pill__label">
        {platform.label}
        {!isDisabled && <span className="visually-hidden"> (opens in a new tab)</span>}
      </span>
      <span className="link-pill__end">
        {badge ? <StatusBadge>{badge}</StatusBadge> : <Chevron />}
      </span>
    </span>
  );

  const style = { '--reveal-index': revealIndex };
  const badgeModifier = badge ? ' link-pill--with-badge' : '';

  if (isDisabled) {
    return (
      <button
        type="button"
        className={`link-pill link-pill--disabled${badgeModifier}`}
        style={style}
        aria-disabled="true"
      >
        {content}
      </button>
    );
  }

  return (
    <a
      className={`link-pill${badgeModifier}`}
      style={style}
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  );
}
