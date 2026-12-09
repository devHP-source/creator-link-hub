import './Skeleton.css';

/**
 * Loading placeholder shaped like the element it stands in for.
 * Decorative: the loading state is announced by the container (aria-busy).
 * @param {{ variant: 'pill' }} props - More shapes (number, badge, card) arrive with later phases.
 */
export default function Skeleton({ variant }) {
  return <span className={`skeleton skeleton--${variant}`} aria-hidden="true" />;
}
