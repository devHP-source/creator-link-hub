import { site } from '../config/site.js';
import { useTranslation } from '../hooks/useTranslation.js';
import { termsEn } from '../i18n/legal/termsEn.js';
import { termsIt } from '../i18n/legal/termsIt.js';
import LegalDocument from '../components/legal-document/LegalDocument.jsx';

const SOURCES = { en: termsEn, it: termsIt };

export default function TermsPage() {
  const { language } = useTranslation();
  return <LegalDocument source={SOURCES[language] ?? termsEn} brandName={site.brandName} />;
}
