import logoUrl from '../../assets/brand/logo.jpg';
import './Background.css';

export default function Background() {
  return (
    <div className="background" aria-hidden="true">
      <img className="background__image" src={logoUrl} alt="" />
      <div className="background__overlay" />
    </div>
  );
}
