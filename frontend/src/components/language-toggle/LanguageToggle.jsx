import { useTranslation } from '../../hooks/useTranslation.js';
import { SUPPORTED_LANGUAGES } from '../../i18n/languages.js';
import './LanguageToggle.css';

// variant 'segmented': the filled two-button switch on the desktop brand tile.
export default function LanguageToggle({ variant = null }) {
  const { language, setLanguage, t } = useTranslation();

  return (
    <div
      className={`language-toggle${variant ? ` language-toggle--${variant}` : ''}`}
      role="group"
      aria-label={t('languageToggle.label')}
    >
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
