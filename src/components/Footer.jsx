import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-divider" />
      <div className="container">
        <div className="footer-grid">
          {/* Company */}
          <div className="footer-column">
            <h4 className="footer-column-title">Company</h4>
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#studio">Studio</a>
              <a href="#services">Service</a>
              <a href="#">Blog</a>
            </div>
          </div>

          {/* Terms & Policies */}
          <div className="footer-column">
            <h4 className="footer-column-title">Terms & Policies</h4>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Explore</a>
              <a href="#">Accessibility</a>
            </div>
          </div>

          {/* Follow Us */}
          <div className="footer-column">
            <h4 className="footer-column-title">Follow Us</h4>
            <div className="footer-links">
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
              <a href="#">Youtube</a>
              <a href="#">Twitter</a>
            </div>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4 className="footer-column-title">Terms & Policies</h4>
            <div className="footer-links">
              <p>1498w Fulton ste, STE<br />2D Chicago, IL 63867.</p>
              <p>(123) 456789000</p>
              <p>info@elementum.com</p>
            </div>
          </div>
        </div>

        <p className="footer-copyright">
          ©2023 Elementum. All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
