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

/* Three kinds of pill:
 * - link: platform.url opens in a new tab;
 * - action: onActivate is set, an enabled button that opens a dialog (Discord);
 * - disabled: an aria-disabled button, so it stays focusable and the badge is announced.
 * badge: a string (shown as a StatusBadge) or a ready element (e.g. a badge skeleton).
 * muted: label and icon in the muted ink (Discord full / coming soon).
 * meta: optional element shown after the label, e.g. the live subscriber count.
 */
export default function LinkPill({
  ref = null,
  platform,
  revealIndex = 0,
  disabled = false,
  muted = false,
  badge = null,
  meta = null,
  onActivate = null,
}) {
  const { t } = useTranslation();
  const iconUrl = getIconUrl(platform.icon);
  const isDisabled = disabled || (!platform.url && !onActivate);
  const isLink = !isDisabled && !onActivate;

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
        {isLink && <span className="visually-hidden"> {t('linkPill.opensInNewTab')}</span>}
      </span>
      <span className="link-pill__end">
        {typeof badge === 'string' ? <StatusBadge>{badge}</StatusBadge> : (badge ?? <Chevron />)}
      </span>
    </span>
  );

  const style = { '--reveal-index': revealIndex };
  const className = [
    'link-pill',
    isDisabled && 'link-pill--disabled',
    muted && 'link-pill--muted',
    badge && 'link-pill--with-badge',
  ]
    .filter(Boolean)
    .join(' ');

  if (isLink) {
    return (
      <a
        ref={ref}
        className={className}
        style={style}
        href={platform.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      className={className}
      style={style}
      aria-disabled={isDisabled ? 'true' : undefined}
      aria-haspopup={isDisabled ? undefined : 'dialog'}
      onClick={isDisabled ? undefined : onActivate}
    >
      {content}
    </button>
  );
}
