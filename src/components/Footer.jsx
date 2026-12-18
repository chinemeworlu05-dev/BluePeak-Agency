export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <a href="#home" aria-label="Bluepeak back to top">
          <img
            src="/images/bluepeak-logo.png"
            alt="BluePeak"
            className="footer-logo-img"
          />
        </a>
      </div>

      <hr className="footer-full-divider" />

      <div className="container footer-bottom">
        <p className="footer-brand-name">Bluepeak</p>
        <p className="footer-tagline">Building ideas into digital experiences.</p>

        <hr className="footer-inner-divider" />

        <p className="footer-copyright">
          &copy; 2026 Bluepeak Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
