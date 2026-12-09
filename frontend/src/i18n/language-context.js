import { createContext } from 'react';

export const LanguageContext = createContext(null); // Kept apart from LanguageProvider so Fast Refresh works (component files export only components).
