import { useEffect, useLayoutEffect, useMemo } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '../../config/routes.js';
import { siteUrl } from '../../config/siteUrl.js';
import { usePageFocus } from '../../hooks/usePageFocus.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { parseLegalBlocks, parseLegalInline } from '../../utils/legalMarkup.js';
import Background from '../background/Background.jsx';
import Footer from '../footer/Footer.jsx';
import Header from '../header/Header.jsx';
import './LegalDocument.css';

// Links to the site itself stay in the app (same tab); every other URL opens in a new tab.
const INTERNAL_ORIGINS = [...new Set([new URL(siteUrl).origin, window.location.origin])];

function InlineText({ text, opensInNewTab }) {
  return parseLegalInline(text, INTERNAL_ORIGINS).map((token, index) => {
    switch (token.type) {
      case 'strong':
        return <strong key={index}>{token.text}</strong>;
      case 'code':
        return (
          <code key={index} className="legal-document__code">
            {token.text}
          </code>
        );
      case 'link':
        if (token.path) {
          return (
            <Link key={index} className="legal-document__link" to={token.path}>
              {token.text}
            </Link>
          );
        }
        if (token.href.startsWith('mailto:')) {
          return (
            <a key={index} className="legal-document__link" href={token.href}>
              {token.text}
            </a>
          );
        }
        return (
          <a
            key={index}
            className="legal-document__link"
            href={token.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {token.text}
            <span className="visually-hidden"> {opensInNewTab}</span>
          </a>
        );
      default:
        return token.text;
    }
  });
}

// headingRef: the title takes focus after an in-app navigation (usePageFocus).
function Block({ block, opensInNewTab, headingRef }) {
  const inline = (text) => <InlineText text={text} opensInNewTab={opensInNewTab} />;

  switch (block.type) {
    case 'title':
      return (
        <h1 ref={headingRef} className="legal-document__title" tabIndex={-1}>
          {inline(block.text)}
        </h1>
      );
    case 'heading':
      return <h2 className="legal-document__heading">{inline(block.text)}</h2>;
    case 'subheading':
      return <h3 className="legal-document__subheading">{inline(block.text)}</h3>;
    case 'list':
      return (
        <ul className="legal-document__list">
          {block.items.map((item, index) => (
            <li key={index}>{inline(item)}</li>
          ))}
        </ul>
      );
    default:
      return <p className="legal-document__paragraph">{inline(block.text)}</p>;
  }
}

// Full page for a legal text (privacy policy, terms). source: the text in the format described in
// utils/legalMarkup.js, already in the current language.
export default function LegalDocument({ source, brandName }) {
  const { t } = useTranslation();
  const blocks = useMemo(() => parseLegalBlocks(source), [source]);
  const title = blocks.find((block) => block.type === 'title')?.text ?? '';
  const opensInNewTab = t('linkPill.opensInNewTab');
  const headingRef = usePageFocus();

  // Footer links are at the bottom of the previous page: start reading from the top.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} · ${brandName}`;
    return () => {
      document.title = previousTitle;
    };
  }, [title, brandName]);

  return (
    <>
      <Background />
      <div className="page legal-document">
        <Header brandName={brandName} brandTag="p" />
        <main className="legal-document__main">
          <Link className="legal-document__back" to={ROUTES.home}>
            <span aria-hidden="true">‹ </span>
            {t('legalPage.back')}
          </Link>
          <article className="legal-document__article">
            {blocks.map((block, index) => (
              <Block
                key={index}
                block={block}
                opensInNewTab={opensInNewTab}
                headingRef={headingRef}
              />
            ))}
          </article>
        </main>
        <Footer brandName={brandName} />
      </div>
    </>
  );
}
