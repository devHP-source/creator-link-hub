import { useTranslation } from '../../hooks/useTranslation.js';
import { formatCompactCount } from '../../i18n/format-count.js';
import Skeleton from '../skeleton/Skeleton.jsx';
import './SubscriberCount.css';

const REEL_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function isDigit(char) {
  return char >= '0' && char <= '9';
}

// One vertical 0–9 reel per digit; changing --digit slides the reel (odometer roll, CSS only).
function RollingDigit({ digit }) {
  return (
    <span className="subscriber-count__digit">
      <span className="subscriber-count__reel" style={{ '--digit': Number(digit) }}>
        {REEL_DIGITS.map((reelDigit) => (
          <span key={reelDigit} className="subscriber-count__reel-digit">
            {reelDigit}
          </span>
        ))}
      </span>
    </span>
  );
}

// value: number, or null while loading. source ('loading' | 'live' | 'fallback') is exposed as
// data-source for debugging only; the fallback looks the same as a live value on purpose.
export default function SubscriberCount({ value, source }) {
  const { language, t } = useTranslation();
  const hasValue = value !== null;
  const text = hasValue ? formatCompactCount(value, language) : '';
  const chars = [...text];

  return (
    <span className="subscriber-count" data-source={source}>
      {hasValue ? (
        <span className="subscriber-count__value" aria-hidden="true">
          {chars.map((char, index) => {
            const positionFromRight = chars.length - index; // keeps units on the same reel
            return isDigit(char) ? (
              <RollingDigit key={`digit-${positionFromRight}`} digit={char} />
            ) : (
              <span key={`char-${positionFromRight}`} className="subscriber-count__char">
                {char}
              </span>
            );
          })}
        </span>
      ) : (
        <Skeleton variant="count" />
      )}
      <span className="visually-hidden" aria-live="polite">
        {hasValue ? ` ${text} ${t('youtube.subscribers')}` : ''}
      </span>
    </span>
  );
}
