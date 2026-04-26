import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">Dhirendra Kumar</p>
          <p className="muted">
            Frontend developer building modern websites for shops, salons, schools, and small businesses.
          </p>
        </div>

        <div>
          <p className="footer-title">Quick Links</p>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <p className="footer-title">Get In Touch</p>
          <p className="muted">dhirendra9032@gmail.com</p>
          <p className="muted">+91 86043 90422</p>
          <p className="muted">Lucknow, Uttar Pradesh</p>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Dhirendra Kumar. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
