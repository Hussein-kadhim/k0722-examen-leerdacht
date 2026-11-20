import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row text-center text-md-start">
          <div className="col-6 col-md-3 mb-2 mb-md-0">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-link">
              Instagram
            </a>
          </div>
          <div className="col-6 col-md-3 mb-2 mb-md-0">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-link">
              Facebook
            </a>
          </div>
          <div className="col-6 col-md-3">
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="footer-link">
              Pinterest
            </a>
          </div>
          <div className="col-6 col-md-3">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-link">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
