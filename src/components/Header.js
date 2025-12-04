import React from 'react';
import { Link } from 'react-router-dom';

function Header({ darkMode, toggleDarkMode }) {
  return (
    <header className={`site-header ${darkMode ? 'dark-mode' : ''}`}>
      <div className="header-container">
        <Link to="/" className="site-branding">
          <div className="logo">NJ</div>
          <span>NewJobs<span style={{ color: '#FF7F50' }}>PK</span></span>
        </Link>

        <nav className="main-navigation">
          <a href="https://newjobspk.com">Home</a>
          <a href="https://newjobspk.com/jobs">Find Jobs</a>
          <a href="https://newjobspk.com/about">About Us</a>
          <a href="https://newjobspk.com/contact">Contact</a>
        </nav>

        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button className="post-job-btn" onClick={() => alert('Post a Job feature coming soon!')}>
            Post a Job
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
