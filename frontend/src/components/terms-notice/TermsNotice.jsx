import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { YOUTUBE_TERMS_URL } from '../../config/legal.js';
import { ROUTES } from '../../config/routes.js';
import { NOTICE_EXIT_FALLBACK_MS } from '../../config/timing.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { formatRich } from '../../i18n/formatRich.js';
import './TermsNotice.css';

// YouTube agreement notice: a non-modal card fixed at the bottom of the home page. It never takes
// focus on its own. isOpen: false plays the exit fade, then the card unmounts.
// onHeightChange(px) reports the space the card covers (0 when gone), so the page can reserve it.
export default function TermsNotice({ isOpen, onAgree, onNotNow, onHeightChange }) {
  const { t } = useTranslation();
  const [isRendered, setIsRendered] = useState(isOpen);
  const noticeRef = useRef(null);
  const titleId = useId();

  if (isOpen && !isRendered) setIsRendered(true);

  // Under reduced motion the exit lasts 0ms; the timer covers a missed animationend.
  useEffect(() => {
    if (isOpen || !isRendered) return undefined;
    const timerId = setTimeout(() => setIsRendered(false), NOTICE_EXIT_FALLBACK_MS);
    return () => clearTimeout(timerId);
  }, [isOpen, isRendered]);

  useLayoutEffect(() => {
    const notice = noticeRef.current;
    if (!notice || !isOpen) {
      onHeightChange(0);
      return undefined;
    }

    const observer = new ResizeObserver(([entry]) => {
      onHeightChange(entry.borderBoxSize?.[0]?.blockSize ?? notice.offsetHeight);
    });
    observer.observe(notice);
    return () => observer.disconnect();
  }, [isOpen, isRendered, onHeightChange]);

  // Browsers only scroll a focused element that is outside the viewport; one inside it but under
  // this fixed card stays hidden. Scroll it clear, leaving the same gap as below the card.
  useEffect(() => {
    if (!isOpen) return undefined;

    function handleFocusIn(event) {
      const notice = noticeRef.current;
      if (!notice || notice.contains(event.target)) return;
      const target = event.target.getBoundingClientRect();
      const card = notice.getBoundingClientRect();
      if (target.bottom <= card.top || target.top >= card.bottom) return;
      window.scrollBy(0, target.bottom - card.top + (window.innerHeight - card.bottom));
    }

    document.addEventListener('focusin', handleFocusIn);
    return () => document.removeEventListener('focusin', handleFocusIn);
  }, [isOpen]);

  function handleAnimationEnd(event) {
    if (!isOpen && event.target === event.currentTarget) setIsRendered(false);
  }

  if (!isRendered) return null;

  return (
    <div
      ref={noticeRef}
      className={`terms-notice${isOpen ? '' : ' terms-notice--leaving'}`}
      role="region"
      aria-labelledby={titleId}
      inert={!isOpen}
      onAnimationEnd={handleAnimationEnd}
    >
      <h2 id={titleId} className="terms-notice__title">
        {t('termsNotice.title')}
      </h2>
      <p className="terms-notice__text">
        {formatRich(t('termsNotice.text'), {
          terms: (
            <Link className="terms-notice__link" to={ROUTES.terms}>
              {t('termsNotice.termsLink')}
            </Link>
          ),
          youtubeTerms: (
            <a
              className="terms-notice__link"
              href={YOUTUBE_TERMS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('termsNotice.youtubeTermsLink')}
              <span className="visually-hidden"> {t('linkPill.opensInNewTab')}</span>
            </a>
          ),
          privacy: (
            <Link className="terms-notice__link" to={ROUTES.privacy}>
              {t('termsNotice.privacyLink')}
            </Link>
          ),
        })}
      </p>
      <p className="terms-notice__note">{t('termsNotice.note')}</p>
      <div className="terms-notice__actions">
        <button
          type="button"
          className="terms-notice__button terms-notice__button--primary"
          onClick={onAgree}
        >
          {t('termsNotice.agree')}
        </button>
        <button type="button" className="terms-notice__button" onClick={onNotNow}>
          {t('termsNotice.notNow')}
        </button>
      </div>
    </div>
  );
}
