import { site } from '../config/site.js';
import { useTranslation } from '../hooks/useTranslation.js';
import { privacyEn } from '../i18n/legal/privacyEn.js';
import { privacyIt } from '../i18n/legal/privacyIt.js';
import LegalDocument from '../components/legal-document/LegalDocument.jsx';

const SOURCES = { en: privacyEn, it: privacyIt };

export default function PrivacyPage() {
  const { language } = useTranslation();
  return <LegalDocument source={SOURCES[language] ?? privacyEn} brandName={site.brandName} />;
}
