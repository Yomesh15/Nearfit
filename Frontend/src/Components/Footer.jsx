import React from "react";
import "../css/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <h3>NearFit</h3>
          <p>
            Your fitness journey starts here. Train smart, stay strong, and
            achieve your goals with NearFit.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Workouts</li>
            <li>Gallery</li>
            <li>BMI</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>📍 NearFit Gym, Main Road, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@nearfit.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} NearFit. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
