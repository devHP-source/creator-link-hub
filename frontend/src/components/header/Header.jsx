import logoUrl from '../../assets/brand/logo-360.webp';
import LanguageToggle from '../language-toggle/LanguageToggle.jsx';
import './Header.css';

// brandTag: 'h1' on the home page; another tag where the page has its own h1 (legal pages).
// headingRef: set when the brand name is the page heading that takes focus after navigation.
export default function Header({ brandName, brandTag: BrandTag = 'h1', headingRef = null }) {
  return (
    <header className="header">
      <img className="header__avatar" src={logoUrl} alt="" />
      <BrandTag ref={headingRef} className="header__brand" tabIndex={headingRef ? -1 : undefined}>
        {brandName}
      </BrandTag>
      <LanguageToggle />
    </header>
  );
}
