import './Footer.css';

/**
 * Copyright line. The "Privacy & Cookies" link is added with the /privacy page (Phase 8).
 * @param {{ brandName: string }} props
 */
export default function Footer({ brandName }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__text">
        © {year} {brandName}
      </p>
    </footer>
  );
}
