import './Skeleton.css';

/**
 * Loading placeholder shaped like the element it stands in for.
 * Decorative (aria-hidden). A container that is really waiting for data may mark itself
 * aria-busy; the pill list does not, because its links are local.
 * @param {{ variant: 'pill' }} props - More shapes (number, badge, card) arrive with later phases.
 */
export default function Skeleton({ variant }) {
  return <span className={`skeleton skeleton--${variant}`} aria-hidden="true" />;
}
