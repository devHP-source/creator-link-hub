import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation.js';
import { SUPPORTED_LANGUAGES } from '../../i18n/languages.js';
import './LanguageToggle.css';

function languageIndex(code) {
  return SUPPORTED_LANGUAGES.findIndex((option) => option.code === code);
}

// variant 'segmented': the two-button switch with a sliding indicator on the desktop brand tile.
export default function LanguageToggle({ variant = null }) {
  const { language, setLanguage, t } = useTranslation();
  const isSegmented = variant === 'segmented';

  // Remember the previous language to know which way the indicator slides. Null until the
  // first change, so the indicator never animates on mount.
  const [previousLanguage, setPreviousLanguage] = useState(language);
  const [slide, setSlide] = useState(null);
  if (language !== previousLanguage) {
    const from = languageIndex(previousLanguage);
    setPreviousLanguage(language);
    setSlide({ from, direction: languageIndex(language) > from ? 'forward' : 'backward' });
  }

  return (
    <div
      className={`language-toggle${variant ? ` language-toggle--${variant}` : ''}`}
      role="group"
      aria-label={t('languageToggle.label')}
    >
      {isSegmented && (
        // The key remounts the span on every change, so the slide always restarts from the start.
        <span
          key={language}
          className={`language-toggle__indicator${slide ? ` language-toggle__indicator--${slide.direction}` : ''}`}
          style={{ '--toggle-index': languageIndex(language), '--toggle-from': slide?.from ?? 0 }}
          aria-hidden="true"
        />
      )}
      {SUPPORTED_LANGUAGES.map((option) => (
        <button
          key={option.code}
          type="button"
          className="language-toggle__button"
          lang={option.code}
          aria-pressed={language === option.code}
          onClick={() => setLanguage(option.code)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
