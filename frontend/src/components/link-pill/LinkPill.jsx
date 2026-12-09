import { getIconUrl } from '../../assets/icons/index.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import StatusBadge from '../status-badge/StatusBadge.jsx';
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

// Disabled pills are aria-disabled buttons, so they stay focusable and the badge is announced.
// meta: optional element shown after the label, e.g. the live subscriber count.
export default function LinkPill({
  platform,
  revealIndex = 0,
  disabled = false,
  badge = null,
  meta = null,
}) {
  const { t } = useTranslation();
  const iconUrl = getIconUrl(platform.icon);
  const isDisabled = disabled || !platform.url;

  const content = (
    <span className="link-pill__body">
      <span
        className="link-pill__icon"
        style={iconUrl ? { '--icon-url': `url("${iconUrl}")` } : undefined}
        aria-hidden="true"
      />
      <span className={`link-pill__label${meta ? ' link-pill__label--with-meta' : ''}`}>
        {platform.label}
        {meta && (
          <>
            <span className="link-pill__separator" aria-hidden="true">
              ·
            </span>
            {meta}
          </>
        )}
        {!isDisabled && <span className="visually-hidden"> {t('linkPill.opensInNewTab')}</span>}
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
