import './StatusBadge.css';

export default function StatusBadge({ children }) {
  // The text carries the meaning, never color alone.
  return <span className="status-badge">{children}</span>;
}
