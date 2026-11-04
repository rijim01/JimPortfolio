import { useState } from "react";
import { navLinks, WHATSAPP_URL } from "../data/portfolio";
import { ExternalLink, Logo } from "./common";

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Logo />

        <nav className={`nav-links${menuOpen ? " active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={
                link.href === `#${activeSection}` ? "location" : undefined
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <ExternalLink href={WHATSAPP_URL} className="nav-button whatsapp-nav">
          <i className="fa-brands fa-whatsapp"></i> Let's Talk
        </ExternalLink>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
