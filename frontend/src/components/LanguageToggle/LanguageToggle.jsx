import { Fragment, useState } from 'react';
import './LanguageToggle.css';

const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
];

/**
 * EN | IT switch.
 * Phase 1 placeholder: only the pressed state changes. Phase 2 connects it to LanguageContext.
 */
export default function LanguageToggle() {
  const [current, setCurrent] = useState('en');

  return (
    <div className="language-toggle" role="group" aria-label="Language">
      {LANGUAGES.map((language, index) => (
        <Fragment key={language.code}>
          {index > 0 && (
            <span className="language-toggle__divider" aria-hidden="true">
              |
            </span>
          )}
          <button
            type="button"
            className="language-toggle__button"
            lang={language.code}
            aria-pressed={current === language.code}
            onClick={() => setCurrent(language.code)}
          >
            {language.label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
