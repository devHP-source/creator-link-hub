import logoUrl from '../../assets/brand/logo.jpg';
import LanguageToggle from '../language-toggle/LanguageToggle.jsx';
import './Header.css';

export default function Header({ brandName }) {
  return (
    <header className="header">
      <img className="header__avatar" src={logoUrl} alt="" />
      <h1 className="header__brand">{brandName}</h1>
      <LanguageToggle />
    </header>
  );
}
