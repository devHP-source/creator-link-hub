import './StatusBadge.css';

// tone 'open': Discord's blurple, for the desktop tile.
export default function StatusBadge({ children, tone = null }) {
  const className = `status-badge${tone ? ` status-badge--${tone}` : ''}`;

  // The text carries the meaning, never color alone.
  return <span className={className}>{children}</span>;
}
