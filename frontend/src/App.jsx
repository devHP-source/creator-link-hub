import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { ROUTES } from './config/routes.js';
import HomePage from './pages/HomePage.jsx';

// Rarely visited pages, loaded only when opened (the QR generator and the legal texts stay out of
// the main bundle).
const QrPage = lazy(() => import('./pages/QrPage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const TermsPage = lazy(() => import('./pages/TermsPage.jsx'));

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
