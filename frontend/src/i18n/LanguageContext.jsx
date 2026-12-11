import { useCallback, useEffect, useMemo, useState } from 'react';
import { LanguageContext } from './language-context.js';
import {
  detectInitialLanguage,
  isSupportedLanguage,
  saveLanguage,
  translate,
} from './languages.js';

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(detectInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Only an explicit choice is saved; until then the browser language decides on each visit.
  const setLanguage = useCallback((code) => {
    if (!isSupportedLanguage(code)) return;
    setLanguageState(code);
    saveLanguage(code);
  }, []);

  const value = useMemo(
    () => ({ language, setLanguage, t: (key, params) => translate(language, key, params) }),
    [language, setLanguage],
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}
