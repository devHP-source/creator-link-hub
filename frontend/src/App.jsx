import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import HomePage from './pages/HomePage.jsx';

// Unlisted and rarely visited: loaded only when opened.
const QrPage = lazy(() => import('./pages/QrPage.jsx'));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/qr"
        element={
          <Suspense fallback={null}>
            <QrPage />
          </Suspense>
        }
      />
    </Routes>
  );
}
