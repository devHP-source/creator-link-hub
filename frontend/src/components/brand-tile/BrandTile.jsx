import logoUrl from '../../assets/brand/logo.jpg';
import BentoTile from '../bento-tile/BentoTile.jsx';
import LanguageToggle from '../language-toggle/LanguageToggle.jsx';
import './BrandTile.css';

// Replaces the header on desktop.
export default function BrandTile({ brandName, bio }) {
  return (
    <BentoTile className="brand-tile">
      <div className="brand-tile__top">
        <img className="brand-tile__avatar" src={logoUrl} alt="" />
        <LanguageToggle variant="segmented" />
      </div>
      <div className="brand-tile__body">
        <h1 className="brand-tile__name">{brandName}</h1>
        <p className="brand-tile__bio">{bio}</p>
      </div>
    </BentoTile>
  );
}
