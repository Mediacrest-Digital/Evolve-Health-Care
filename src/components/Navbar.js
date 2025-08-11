import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#" className="logo">
          <span>Evolve Homecare KE</span>
        </a>
        <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
          <li className="nav-item">
            <a href="#home" onClick={handleLinkClick}>
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="#services" onClick={handleLinkClick}>
              Services
            </a>
          </li>
          <li className="nav-item">
            <a href="#about" onClick={handleLinkClick}>
              About
            </a>
          </li>
          <li className="nav-item">
            <a href="#contact" onClick={handleLinkClick}>
              Contact
            </a>
          </li>
        </ul>
        <div
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
