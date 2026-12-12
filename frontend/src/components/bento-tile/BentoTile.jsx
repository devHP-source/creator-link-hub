import { useTranslation } from '../../hooks/useTranslation.js';
import './BentoTile.css';

/* Four kinds of tile:
 * - link: href opens in a new tab;
 * - action: onActivate is set, a button that opens a dialog (Discord);
 * - disabled: an aria-disabled button, so it stays focusable and its badge is announced;
 * - plain box: none of the above (brand, QR).
 */
export default function BentoTile({
  ref = null,
  className,
  href = null,
  onActivate = null,
  isDisabled = false,
  children,
}) {
  const { t } = useTranslation();

  if (href) {
    return (
      <a
        ref={ref}
        className={`bento-tile bento-tile--interactive ${className}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <span className="visually-hidden"> {t('linkPill.opensInNewTab')}</span>
      </a>
    );
  }

  if (isDisabled) {
    return (
      <button type="button" className={`bento-tile ${className}`} aria-disabled="true">
        {children}
      </button>
    );
  }

  if (onActivate) {
    return (
      <button
        type="button"
        className={`bento-tile bento-tile--interactive ${className}`}
        aria-haspopup="dialog"
        onClick={onActivate}
      >
        {children}
      </button>
    );
  }

  return <div className={`bento-tile ${className}`}>{children}</div>;
}
