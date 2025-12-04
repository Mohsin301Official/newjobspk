import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '3rem' }}>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you're looking for doesn't exist.</p>
      <Link to="/" style={{ padding: '0.5rem 1rem', background: '#FF7F50', color: 'white', borderRadius: '0.5rem', textDecoration: 'none' }}>
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;
