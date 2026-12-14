import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { ROUTES } from './config/routes.js';
import HomePage from './pages/HomePage.jsx';

// Marks the history entry that was already reloaded once, so a chunk that keeps failing never
// loops. history.state survives a reload and belongs to this entry only (no storage).
const CHUNK_RELOAD_FLAG = 'chunkReload';

function setChunkReloadFlag(isSet) {
  const { [CHUNK_RELOAD_FLAG]: _previous, ...state } = window.history.state ?? {};
  window.history.replaceState(isSet ? { ...state, [CHUNK_RELOAD_FLAG]: true } : state, '');
}

// A tab opened before a redeploy asks for chunk names that no longer exist: reload once to get
// the current index.html and its chunks.
function lazyWithReload(importPage) {
  return lazy(() =>
    importPage().then(
      (module) => {
        if (window.history.state?.[CHUNK_RELOAD_FLAG]) setChunkReloadFlag(false);
        return module;
      },
      (error) => {
        if (window.history.state?.[CHUNK_RELOAD_FLAG]) throw error;
        setChunkReloadFlag(true);
        window.location.reload();
        return new Promise(() => {}); // the page is reloading
      },
    ),
  );
}

// Rarely visited pages, loaded only when opened (the QR generator and the legal texts stay out of
// the main bundle).
const QrPage = lazyWithReload(() => import('./pages/QrPage.jsx'));
const PrivacyPage = lazyWithReload(() => import('./pages/PrivacyPage.jsx'));
const TermsPage = lazyWithReload(() => import('./pages/TermsPage.jsx'));

function lazyRoute(Page) {
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path={ROUTES.home} element={<HomePage />} />
      <Route path={ROUTES.privacy} element={lazyRoute(PrivacyPage)} />
      <Route path={ROUTES.terms} element={lazyRoute(TermsPage)} />
      <Route path={ROUTES.qr} element={lazyRoute(QrPage)} />
    </Routes>
  );
}
