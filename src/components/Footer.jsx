import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <nav aria-label="Social media">
          <ul className="row text-center text-md-start list-unstyled mb-0">
            <li className="col-6 col-md-3 mb-2 mb-md-0">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                aria-label="Visit Florist on Instagram"
              >
                Instagram
              </a>
            </li>
            <li className="col-6 col-md-3 mb-2 mb-md-0">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                aria-label="Visit Florist on Facebook"
              >
                Facebook
              </a>
            </li>
            <li className="col-6 col-md-3">
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                aria-label="Visit Florist on Pinterest"
              >
                Pinterest
              </a>
            </li>
            <li className="col-6 col-md-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                aria-label="Visit Florist on Twitter"
              >
                Twitter
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
