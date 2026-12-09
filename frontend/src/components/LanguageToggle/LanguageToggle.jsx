import { useState } from 'react';
import './LanguageToggle.css';

const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
];

export default function LanguageToggle() {
  const [current, setCurrent] = useState('en');

  return (
    <div className="language-toggle" role="group" aria-label="Language">
      {LANGUAGES.map((language) => (
        <button
          key={language.code}
          type="button"
          className="language-toggle__button"
          lang={language.code}
          aria-pressed={current === language.code}
          onClick={() => setCurrent(language.code)}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}
