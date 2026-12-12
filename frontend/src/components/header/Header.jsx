import logoUrl from '../../assets/brand/logo.jpg';
import LanguageToggle from '../language-toggle/LanguageToggle.jsx';
import './Header.css';

// brandTag: 'h1' on the home page; another tag where the page has its own h1 (legal pages).
export default function Header({ brandName, brandTag: BrandTag = 'h1' }) {
  return (
    <header className="header">
      <img className="header__avatar" src={logoUrl} alt="" />
      <BrandTag className="header__brand">{brandName}</BrandTag>
      <LanguageToggle />
    </header>
  );
}
