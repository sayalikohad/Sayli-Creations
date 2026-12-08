
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

import logo from "../assets/images/footer-logo.webp";

const navLinks = [
  { name: "Home Decor", path: "/home-decor" },
  { name: "Gifting", path: "/gifting" },
  { name: "Corporate", path: "/corporate" },
  { name: "Weddings", path: "/weddings" },
];

export default function InnerHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="inner-header">

      {/* Trapezoid White Background */}
      <div
        className="inner-header-shape"
        aria-hidden="true"
      />

      <div className="inner-header-container">

        {/* Logo */}
        <Link
          to="/"
          className="inner-header-logo"
          onClick={() => setIsOpen(false)}
        >
          <img
            src={logo}
            alt="Sayli Creations"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="inner-desktop-nav"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `inner-nav-link ${isActive ? "active" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inner-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="inner-mobile-navigation"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav
          id="inner-mobile-navigation"
          className="inner-mobile-nav"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `inner-mobile-link ${isActive ? "active" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      )}

    </header>
  );
}
