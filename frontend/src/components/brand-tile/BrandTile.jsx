import logoUrl from '../../assets/brand/logo-360.webp';
import BentoTile from '../bento-tile/BentoTile.jsx';
import LanguageToggle from '../language-toggle/LanguageToggle.jsx';
import './BrandTile.css';

// Replaces the header on desktop. headingRef: see Header.
export default function BrandTile({ brandName, bio, headingRef = null }) {
  return (
    <BentoTile className="brand-tile">
      <div className="brand-tile__top">
        <img className="brand-tile__avatar" src={logoUrl} alt="" />
        <LanguageToggle variant="segmented" />
      </div>
      <div className="brand-tile__body">
        <h1 ref={headingRef} className="brand-tile__name" tabIndex={headingRef ? -1 : undefined}>
          {brandName}
        </h1>
        <p className="brand-tile__bio">{bio}</p>
      </div>
    </BentoTile>
  );
}
