import { en } from './en.js';
import { it } from './it.js';

export const LANGUAGE_STORAGE_KEY = 'clh.lang';
export const DEFAULT_LANGUAGE = 'en';

// Short codes shown in the header toggle; language codes are not translated.
export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
];

const dictionaries = { en, it };

export function isSupportedLanguage(code) {
  return typeof code === 'string' && Object.hasOwn(dictionaries, code);
}

// Storage can throw (blocked cookies, some private modes): the page must still work.
function readStoredLanguage() {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveLanguage(code) {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    // Not persisted; the choice still applies until the page is closed.
  }
}

// Saved choice first, then the browser language, then English.
export function detectInitialLanguage() {
  const stored = readStoredLanguage();
  if (isSupportedLanguage(stored)) return stored;

  const browserLanguage = (navigator.language ?? '').toLowerCase();
  return browserLanguage.startsWith('it') ? 'it' : DEFAULT_LANGUAGE;
}

function lookup(dictionary, key) {
  const value = key.split('.').reduce((node, part) => node?.[part], dictionary);
  return typeof value === 'string' ? value : undefined;
}

// Replaces {name} placeholders; unknown placeholders stay visible so they are easy to spot.
function interpolate(text, params) {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    Object.hasOwn(params, name) ? String(params[name]) : match,
  );
}

// Falls back to English, then to the key itself, so a missing string never breaks the page.
export function translate(code, key, params) {
  const text =
    lookup(dictionaries[code], key) ?? lookup(dictionaries[DEFAULT_LANGUAGE], key) ?? key;
  return interpolate(text, params);
}
