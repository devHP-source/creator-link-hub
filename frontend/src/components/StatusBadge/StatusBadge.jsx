import './StatusBadge.css';

/**
 * Small text badge, e.g. "Coming Soon". The text itself carries the meaning (never color alone).
 * @param {{ children: import('react').ReactNode }} props
 */
export default function StatusBadge({ children }) {
  return <span className="status-badge">{children}</span>;
}
