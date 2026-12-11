import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import logoUrl from '../../assets/brand/logo.jpg';
import { wakeServer } from '../../api/client.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { FAILURE_REASON, INVITE_PHASE, useDiscordInvite } from '../../hooks/useDiscordInvite.js';
import TurnstileWidget from '../turnstile-widget/TurnstileWidget.jsx';
import './DiscordModal.css';

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '';

const FOCUSABLE_SELECTOR = 'a[href], button, iframe, [tabindex]:not([tabindex="-1"])';

const STATUS_TEXT_KEYS = {
  [INVITE_PHASE.checking]: 'discordModal.checking',
  [INVITE_PHASE.waking]: 'discordModal.waking',
  [INVITE_PHASE.verified]: 'discordModal.verified',
};

const FAILURE_TEXT_KEYS = {
  [FAILURE_REASON.rejected]: 'discordModal.failed',
  [FAILURE_REASON.unavailable]: 'discordModal.unavailable',
  [FAILURE_REASON.tooManyAttempts]: 'discordModal.tooManyAttempts',
};

function CloseIcon() {
  return (
    <svg
      className="discord-modal__close-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

// Keeps Tab and Shift+Tab inside the dialog. The Turnstile iframe sits in the middle,
function trapTab(event, container) {
  if (event.key !== 'Tab') return;
  const focusable = [...container.querySelectorAll(FOCUSABLE_SELECTOR)];
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

// Mounted only while open. Native <dialog> with showModal(): top layer, inert page behind it.
// returnFocusRef: element that gets focus back on close (the Discord pill or card).
export default function DiscordModal({ brandName, onClose, returnFocusRef }) {
  const { language, t } = useTranslation();
  const invite = useDiscordInvite();
  const [widgetResetKey, setWidgetResetKey] = useState(0);
  const dialogRef = useRef(null);
  const joinLinkRef = useRef(null);
  const pointerDownOnBackdropRef = useRef(false);
  const phaseRef = useRef(invite.phase);
  const titleId = useId();
  const statusId = useId();

  useLayoutEffect(() => {
    phaseRef.current = invite.phase;
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    const returnTarget = returnFocusRef?.current ?? null;
    if (!dialog.open) dialog.showModal();
    wakeServer(); // the server may have slept since the page loaded; wake it while the visitor solves the challenge

    return () => {
      if (returnTarget?.isConnected) returnTarget.focus();
    };
  }, [returnFocusRef]);

  useEffect(() => {
    if (invite.phase === INVITE_PHASE.verified) joinLinkRef.current?.focus();
  }, [invite.phase]);

  const { verify, fail, reset } = invite;

  const handleToken = useCallback(
    (token) => {
      if (phaseRef.current === INVITE_PHASE.verified) return; // auto-refreshed token: invite already shown
      verify(token);
    },
    [verify],
  );

  // 'script' / 'config': the widget could not load at all, which reads as a connection problem.
  const handleWidgetError = useCallback(
    (reason) =>
      fail(
        reason === 'script' || reason === 'config'
          ? FAILURE_REASON.unavailable
          : FAILURE_REASON.rejected,
      ),
    [fail],
  );

  function handleTryAgain() {
    reset();
    setWidgetResetKey((key) => key + 1);
  }

  // Esc closes the dialog natively (Chrome may force it even when "cancel" is prevented),
  // so React state follows the native "close" event.
  function handleNativeClose() {
    onClose();
  }

  // A backdrop click targets the dialog itself and lands outside its box.
  // Press and release must both be outside, so a text selection drag never closes it.
  function isBackdropEvent(event) {
    const dialog = dialogRef.current;
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  function handlePointerDown(event) {
    pointerDownOnBackdropRef.current = isBackdropEvent(event);
  }

  function handleClick(event) {
    if (pointerDownOnBackdropRef.current && isBackdropEvent(event)) onClose();
    pointerDownOnBackdropRef.current = false;
  }

  const isVerified = invite.phase === INVITE_PHASE.verified;
  const isFailed = invite.phase === INVITE_PHASE.failed;
  const statusKey = isFailed
    ? (FAILURE_TEXT_KEYS[invite.failureReason] ?? 'discordModal.failed')
    : STATUS_TEXT_KEYS[invite.phase];

  return (
    <dialog
      ref={dialogRef}
      className="discord-modal"
      aria-modal="true"
      aria-labelledby={titleId}
      onClose={handleNativeClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      onKeyDown={(event) => trapTab(event, dialogRef.current)}
    >
      <div className="discord-modal__panel">
        <button
          type="button"
          className="discord-modal__close"
          aria-label={t('discordModal.close')}
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        <img className="discord-modal__avatar" src={logoUrl} alt="" />
        <h2 id={titleId} className="discord-modal__title">
          {t('discordModal.title', { brand: brandName })}
        </h2>
        <p className="discord-modal__hint">{t('discordModal.opensIn')}</p>

        <TurnstileWidget
          siteKey={TURNSTILE_SITE_KEY}
          language={language}
          resetKey={widgetResetKey}
          onToken={handleToken}
          onError={handleWidgetError}
        />

        <p id={statusId} className="discord-modal__status" role="status">
          {t(statusKey)}
        </p>

        {isVerified ? (
          <a
            ref={joinLinkRef}
            className="discord-modal__action"
            href={invite.inviteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('discordModal.join')}
            <span className="visually-hidden"> {t('linkPill.opensInNewTab')}</span>
          </a>
        ) : (
          
          <button // One button for both states, so focus stays on it after "Try Again".
            type="button"
            className={`discord-modal__action${isFailed ? '' : ' discord-modal__action--inactive'}`}
            aria-disabled={isFailed ? undefined : 'true'}
            aria-describedby={isFailed ? undefined : statusId}
            onClick={isFailed ? handleTryAgain : undefined}
          >
            {t(isFailed ? 'discordModal.tryAgain' : 'discordModal.join')}
          </button>
        )}
      </div>
    </dialog>
  );
}
