import { getIconUrl } from '../../assets/icons/index.js';
import './TileIcon.css';

// Platform icon in the current text color. Decorative: the tile's text names the platform.
export default function TileIcon({ name }) {
  const iconUrl = getIconUrl(name);

  return (
    <span
      className="tile-icon"
      style={iconUrl ? { '--icon-url': `url("${iconUrl}")` } : undefined}
      aria-hidden="true"
    />
  );
}
