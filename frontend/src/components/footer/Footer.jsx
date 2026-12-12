import { Link } from 'react-router';
import { YOUTUBE_TERMS_URL } from '../../config/legal.js';
import { ROUTES } from '../../config/routes.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { formatRich } from '../../i18n/formatRich.js';
import './Footer.css';

export default function Footer({ brandName }) {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__text">
        {formatRich(t('footer.line'), {
          year,
          brand: brandName,
          privacy: (
            <Link className="footer__link" to={ROUTES.privacy}>
              {t('footer.privacyLink')}
            </Link>
          ),
          terms: (
            <Link className="footer__link" to={ROUTES.terms}>
              {t('footer.termsLink')}
            </Link>
          ),
        })}
      </p>
      <p className="footer__text footer__text--small">
        <a
          className="footer__link"
          href={YOUTUBE_TERMS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('footer.youtubeTermsLink')}
          <span className="visually-hidden"> {t('linkPill.opensInNewTab')}</span>
        </a>
      </p>
    </footer>
  );
}
