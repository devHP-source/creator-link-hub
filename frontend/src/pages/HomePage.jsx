import { site } from '../config/site.js';
import Background from '../components/Background/Background.jsx';
import Header from '../components/Header/Header.jsx';
import LinkList from '../components/LinkList/LinkList.jsx';
import Footer from '../components/Footer/Footer.jsx';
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
