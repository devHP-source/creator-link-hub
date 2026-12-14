import { useLayoutEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import sourceLogoUrl from '../assets/brand/logo.jpg';
import logoUrl from '../assets/brand/logo-360.webp';
import { QR_CARD_ERROR_CORRECTION, QR_CARD_HAS_LOGO } from '../config/qr.js';
import { site } from '../config/site.js';
import { siteUrl } from '../config/siteUrl.js';
import { useQrCode } from '../hooks/useQrCode.js';
import { useTranslation } from '../hooks/useTranslation.js';
import { createQrPngFile, createQrSvgFile, saveFile } from '../utils/qrFiles.js';
import { parseQrSize } from '../utils/qrSize.js';
import Background from '../components/background/Background.jsx';
import Footer from '../components/footer/Footer.jsx';
import Header from '../components/header/Header.jsx';
import QrCard from '../components/qr-card/QrCard.jsx';
import './QrPage.css';

const OVERLAY_ROOT_CLASS = 'qr-overlay-root';
const cardLogoUrl = QR_CARD_HAS_LOGO ? logoUrl : null; // shown on the page (same file as the avatar)
const downloadLogoUrl = QR_CARD_HAS_LOGO ? sourceLogoUrl : null; // full-size source for SVG/PNG files

// "PauHD Films" → "pauhd-films-qr"
const fileBaseName = `${site.brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-qr`;

// Transparent page with only the card, for an OBS browser source. Shows nothing if the code
// can't load, so no error ends up on a stream.
function QrOverlay({ code, size }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add(OVERLAY_ROOT_CLASS);
    return () => root.classList.remove(OVERLAY_ROOT_CLASS);
  }, []);

  return (
    <main className="qr-overlay">
      {code && <QrCard code={code} logoUrl={cardLogoUrl} size={size} />}
    </main>
  );
}

function QrDownloads({ code }) {
  const { t } = useTranslation();
  const [hasFailed, setHasFailed] = useState(false);

  async function download(createFile, extension) {
    setHasFailed(false);
    try {
      saveFile(await createFile(code, downloadLogoUrl), `${fileBaseName}.${extension}`);
    } catch {
      setHasFailed(true);
    }
  }

  return (
    <div className="qr-page__downloads">
      <button
        type="button"
        className="qr-page__button"
        onClick={() => download(createQrSvgFile, 'svg')}
      >
        {t('qr.downloadSvg')}
      </button>
      <button
        type="button"
        className="qr-page__button"
        onClick={() => download(createQrPngFile, 'png')}
      >
        {t('qr.downloadPng')}
      </button>
      <p className="qr-page__error" role="status">
        {hasFailed && t('qr.downloadFailed')}
      </p>
    </div>
  );
}

function QrPreview({ code, hasFailed }) {
  const { t } = useTranslation();

  return (
    <>
      <Background />
      <div className="page qr-page">
        <Header brandName={site.brandName} />
        <main className="qr-page__main">
          {code && (
            <>
              <QrCard code={code} logoUrl={cardLogoUrl} />
              <QrDownloads code={code} />
            </>
          )}
          {hasFailed && (
            <p className="qr-page__error" role="alert">
              {t('qr.failed')}
            </p>
          )}
        </main>
        <Footer brandName={site.brandName} />
      </div>
    </>
  );
}

export default function QrPage() {
  const [searchParams] = useSearchParams();
  const { code, hasFailed } = useQrCode(siteUrl, QR_CARD_ERROR_CORRECTION);
  const isOverlay = searchParams.get('overlay') === '1';

  return (
    <>
      <meta name="robots" content="noindex" />
      {isOverlay ? (
        <QrOverlay code={code} size={parseQrSize(searchParams.get('size'))} />
      ) : (
        <QrPreview code={code} hasFailed={hasFailed} />
      )}
    </>
  );
}
