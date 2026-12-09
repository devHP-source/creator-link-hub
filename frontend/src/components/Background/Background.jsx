import logoUrl from '../../assets/brand/logo.jpg';
import './Background.css';

/**
 * Fixed decorative backdrop: blurred logo, vignette and oxblood glow.
 * Uses the same logo file as the header avatar, so it costs no extra download.
 */
export default function Background() {
  return (
    <div className="background" aria-hidden="true">
      <img className="background__image" src={logoUrl} alt="" />
      <div className="background__overlay" />
    </div>
  );
}
