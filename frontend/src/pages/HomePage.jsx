import { site } from '../config/site.js';
import { useYouTubeStats } from '../hooks/useYouTubeStats.js';
import Background from '../components/background/Background.jsx';
import Header from '../components/header/Header.jsx';
import LinkList from '../components/link-list/LinkList.jsx';
import Footer from '../components/footer/Footer.jsx';
import './HomePage.css';

export default function HomePage() {
  // Fetched once here so the mobile list and the desktop carousel share one poller.
  const youtubeStats = useYouTubeStats(site.fallbackSubscribers);

  return (
    <>
      <Background />
      <div className="page home-page">
        <Header brandName={site.brandName} />
        <main className="home-page__main">
          <LinkList platforms={site.platforms} youtubeStats={youtubeStats} />
        </main>
        <Footer brandName={site.brandName} />
      </div>
    </>
  );
}
