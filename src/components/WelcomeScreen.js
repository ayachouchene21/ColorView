import React from 'react';
import './WelcomeScreen.css';

function WelcomeScreen() {
  return (
    <div className="welcome-screen">
      <div className="welcome-container">
        {/* Header with Logo */}
        <header className="welcome-header">
          <div className="welcome-logo-container">
            <div className="welcome-logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <ellipse cx="16" cy="16" rx="12" ry="8" stroke="white" strokeWidth="2" fill="none"/>
                <circle cx="16" cy="16" r="4" fill="white"/>
              </svg>
            </div>
          </div>
          <h1 className="welcome-app-title">ColorView</h1>
          <p className="welcome-text">Bienvenue</p>
          <p className="welcome-subtitle">Choisissez une fonctionnalité</p>
        </header>

        {/* Feature Cards Grid */}
        <div className="welcome-features-grid">
          <div className="welcome-feature-card">
            <div className="welcome-feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="4" width="16" height="16" rx="2" stroke="white" strokeWidth="2"/>
                <circle cx="12" cy="12" r="3" fill="white"/>
              </svg>
            </div>
            <h3 className="welcome-feature-title">Correction en temps réel</h3>
            <p className="welcome-feature-description">Visualisez les vraies couleurs instantanément</p>
          </div>

          <div className="welcome-feature-card">
            <div className="welcome-feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="2"/>
                <path d="M12 8 L12 12 L15 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h3 className="welcome-feature-title">Identifier les couleurs</h3>
            <p className="welcome-feature-description">Comparaison vision normale vs daltonisme</p>
          </div>

          <div className="welcome-feature-card">
            <div className="welcome-feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="6" width="16" height="12" rx="2" stroke="white" strokeWidth="2"/>
                <path d="M4 10 L20 10" stroke="white" strokeWidth="2"/>
                <rect x="8" y="13" width="8" height="4" rx="1" fill="white"/>
              </svg>
            </div>
            <h3 className="welcome-feature-title">Progression</h3>
            <p className="welcome-feature-description">Suivez vos statistiques et votre évolution</p>
          </div>

          <div className="welcome-feature-card">
            <div className="welcome-feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="2"/>
                <path d="M12 8 L12 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="12" cy="16" r="1" fill="white"/>
              </svg>
            </div>
            <h3 className="welcome-feature-title">Éducation</h3>
            <p className="welcome-feature-description">Exercez-vous avec des quiz interactifs</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomeScreen;
