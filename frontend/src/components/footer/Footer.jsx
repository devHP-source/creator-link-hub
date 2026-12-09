import './Footer.css';

// The "Privacy & Cookies" link is added with the /privacy page (Phase 8).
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
