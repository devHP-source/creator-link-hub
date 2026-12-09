import { site } from '../config/site.js';
import Background from '../components/background/Background.jsx';
import Header from '../components/header/Header.jsx';
import LinkList from '../components/link-list/LinkList.jsx';
import Footer from '../components/footer/Footer.jsx';
import './HomePage.css';

export default function HomePage() {
  return (
    <>
      <Background />
      <div className="page home-page">
        <Header brandName={site.brandName} />
        <main className="home-page__main">
          <LinkList platforms={site.platforms} />
        </main>
        <Footer brandName={site.brandName} />
      </div>
    </>
  );
}
