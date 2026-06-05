import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const links = ['Home', 'Studio', 'Services', 'Contact', 'FAQs'];

  return (
    <header className="header container">
      <div className="header-logo">
        <a href="/">Elementum</a>
      </div>

      {/* Desktop Navigation */}
      <nav className="header-nav desktop-only">
        <ul>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`}>{link}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="header-right desktop-only">
        <button className="hamburger-btn" aria-label="Menu">
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle mobile menu">
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            className="header-nav mobile-nav"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ul>
              {links.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} onClick={toggleMobileMenu}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
