import './Skeleton.css';

export default function Skeleton({ variant }) {
  return <span className={`skeleton skeleton--${variant}`} aria-hidden="true" />;
}
