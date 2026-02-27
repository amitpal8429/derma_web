import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <h3 className="footer-logo">
            <span style={{ color: 'var(--primary)' }}>✦</span> Piel
            <span style={{ color: 'var(--primary)' }}>.</span>
          </h3>
          <p>
            Your trusted dermatology partner for comprehensive skin care
            and cosmetic treatments. Healthy skin is beautiful skin.
          </p>
          <div className="social-links">
            <a href="#">f</a>
            <a href="#">in</a>
            <a href="#">tw</a>
            <a href="#">ig</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#doctors">Our Doctors</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Skin Analysis</a></li>
            <li><a href="#services">Botox & Fillers</a></li>
            <li><a href="#services">Laser Therapy</a></li>
            <li><a href="#services">Acne Treatment</a></li>
            <li><a href="#services">Chemical Peels</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="contact-list">
            <li>📍 123 Skin Care Blvd, NY</li>
            <li>📞 +1 (555) 123-4567</li>
            <li>✉️ info@pielclinic.com</li>
            <li>⏰ Mon–Fri: 8AM–6PM</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 Piel Dermatology & Skin Care. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer