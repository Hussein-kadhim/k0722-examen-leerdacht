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
          <a href="#home" className="navbar-brand-name">
            Florist
          </a>

          <nav className={`nav-menu ${open ? "active" : ""}`}>
            <a href="#home" className="nav-item-link" onClick={() => setOpen(false)}>
              Home
            </a>
            <a href="#roses" className="nav-item-link" onClick={() => setOpen(false)}>
              Roses
            </a>
            <a href="#bouquets" className="nav-item-link" onClick={() => setOpen(false)}>
              Bouquets
            </a>
            <a href="#plants" className="nav-item-link" onClick={() => setOpen(false)}>
              Plants
            </a>
            <a href="#gifts" className="nav-item-link" onClick={() => setOpen(false)}>
              Gifts
            </a>
            <a href="#animals" className="nav-item-link" onClick={() => setOpen(false)}>
              Animals
            </a>
            <a href="#location" className="nav-item-link location-link" onClick={() => setOpen(false)}>
              Location
            </a>
          </nav>
        </div>

        <button className="nav-toggle-btn d-md-none" onClick={toggleMenu}>
          &#9776;
        </button>
      </div>
    </header>
  );
}

export default Navbar;
