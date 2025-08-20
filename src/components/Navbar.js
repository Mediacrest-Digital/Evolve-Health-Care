import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import EvolveLogo from "../images/Evolve.jpg";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav
      className="navbar"
      style={{
        // position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1000,
      }}
    >
      <div
        className="nav-container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
        }}
      >
        <Link
          to="/"
          className="logo"
          onClick={handleLinkClick}
          aria-label="Home"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            marginRight: "32px",
          }}
        >
          <img
            src={EvolveLogo}
            alt="Evolve Homecare KE Logo"
            style={{
              height: "60px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(25,118,210,0.15)",
              background: "#e3f2fd",
              padding: "4px",
              marginRight: "12px",
            }}
          />
          <span
            className="brand-text"
            style={{
              fontWeight: "bold",
              fontSize: "2rem",
              letterSpacing: "1px",
              color: "#fff",
              background: "none",
            }}
          >
            Evolve Homecare KE
          </span>
        </Link>
        <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
          <li className="nav-item">
            <Link to="/" onClick={handleLinkClick}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/services" onClick={handleLinkClick}>
              Services
            </Link>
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
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            className={`hamburger ${isMenuOpen ? "active" : ""}`}
            onClick={toggleMenu}
            style={{ marginLeft: "16px" }}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
