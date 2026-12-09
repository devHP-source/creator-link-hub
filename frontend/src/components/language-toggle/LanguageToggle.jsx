import { useTranslation } from '../../hooks/useTranslation.js';
import { SUPPORTED_LANGUAGES } from '../../i18n/languages.js';
import './LanguageToggle.css';

export default function LanguageToggle() {
  const { language, setLanguage, t } = useTranslation();

  return (
    <div className="language-toggle" role="group" aria-label={t('languageToggle.label')}>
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
