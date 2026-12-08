import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  function toggleMenu() {
    setOpen(!open);
  }

  return (
    <header className="navbar-header">
      <div className="container d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center">
          <a href="#home" className="navbar-brand-name" aria-label="Florist home">
            Florist
          </a>

          <nav
            id="main-navigation"
            className={`nav-menu ${open ? "active" : ""}`}
            aria-label="Main navigation"
          >
            <ul className="nav-list">
              <li>
                <a href="#home" className="nav-item-link" onClick={() => setOpen(false)}>
                  Home
                </a>
              </li>
              <li>
                <a href="#roses" className="nav-item-link" onClick={() => setOpen(false)}>
                  Roses
                </a>
              </li>
              <li>
                <a href="#bouquets" className="nav-item-link" onClick={() => setOpen(false)}>
                  Bouquets
                </a>
              </li>
              <li>
                <a href="#plants" className="nav-item-link" onClick={() => setOpen(false)}>
                  Plants
                </a>
              </li>
              <li>
                <a href="#gifts" className="nav-item-link" onClick={() => setOpen(false)}>
                  Gifts
                </a>
              </li>
              <li>
                <a href="#animals" className="nav-item-link" onClick={() => setOpen(false)}>
                  Animals
                </a>
              </li>
              <li>
                <a href="#location" className="nav-item-link location-link" onClick={() => setOpen(false)}>
                  Location
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <button
          type="button"
          className="nav-toggle-btn d-md-none"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          <span aria-hidden="true">&#9776;</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
