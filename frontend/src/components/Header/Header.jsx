import logoUrl from '../../assets/brand/logo.jpg';
import LanguageToggle from '../LanguageToggle/LanguageToggle.jsx';
import './Header.css';

/**
 * @param {{ brandName: string }} props
 */
export default function Header({ brandName }) {
  return (
    <header className="header">
      {/* Decorative: the brand name next to it already names the page. */}
      <img className="header__avatar" src={logoUrl} alt="" />
      <h1 className="header__brand">{brandName}</h1>
      <LanguageToggle />
    </header>
  );
}
