import React from 'react';
import './HomePage.css';

function HomePage() {
  const handleLoginSignup = () => {
    // Handle navigation to login/signup screen
    console.log('Navigate to login/signup');
  };

  return (
    <div className="homepage">
      <div className="homepage-container">
        {/* Logo with white frame */}
        <div className="homepage-logo">
          <div className="logo-frame">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <ellipse cx="30" cy="30" rx="22" ry="15" stroke="white" strokeWidth="2.5" fill="none"/>
              <circle cx="30" cy="30" r="8" fill="white"/>
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="homepage-title">Bienvenue sur ColorView</h1>

        {/* Buttons */}
        <div className="homepage-buttons">
          <button className="homepage-button signup-button" onClick={handleLoginSignup}>
            S'inscrire
          </button>
          <button className="homepage-button login-button" onClick={handleLoginSignup}>
            Se connecter
          </button>
        </div>
       
      </div>
    </div>
  );
}

export default HomePage;
