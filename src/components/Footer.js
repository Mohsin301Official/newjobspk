import React from 'react';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About NewJobsPK</h3>
          <p>NewJobsPK is the leading job portal in Pakistan, connecting talented professionals with top companies across the country.</p>
        </div>

        <div className="footer-section">
        <h3>Quick Links</h3>
          <ul>
           <li><a href="/">Home</a></li>
           <li><a href="https://newjobspk.com/jobs">Find Jobs</a></li>
           <li><a href="https://newjobspk.com/about-us">About Us</a></li>
           <li><a href="https://newjobspk.com/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul>
            <li>Email: info@newjobspk.com</li>
            <li>Phone: +92 3106988770</li>
            <li>Bahawalpur, Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} NewJobsPK. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
