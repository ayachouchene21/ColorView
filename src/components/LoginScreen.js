import React, { useState } from 'react';
import './LoginScreen.css';

function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', { email, password });
  };

  const handleGoogleLogin = () => {
    // Handle Google login
    console.log('Google login');
  };

  const handleAppleLogin = () => {
    // Handle Apple login
    console.log('Apple login');
  };

  return (
    <div className="login-screen">
      <div className="login-container">
        {/* Header with Logo */}
        <header className="login-header">
          <div className="login-logo-container">
            <div className="login-logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <ellipse cx="16" cy="16" rx="12" ry="8" stroke="white" strokeWidth="2" fill="none"/>
                <circle cx="16" cy="16" r="4" fill="white"/>
              </svg>
            </div>
          </div>
          <h1 className="login-title">Connexion</h1>
          <p className="login-subtitle">Bienvenue sur ColorView</p>
        </header>

        {/* Login Form */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <div className="input-wrapper">
              <svg className="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="4" width="16" height="12" rx="2" stroke="#002855" strokeWidth="1.5"/>
                <path d="M2 6 L10 11 L18 6" stroke="#002855" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input
                type="email"
                className="form-input"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Mot de passe</label>
            <div className="input-wrapper">
              <svg className="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="4" y="9" width="12" height="8" rx="1" stroke="#002855" strokeWidth="1.5"/>
                <path d="M6 9 V6 C6 3.8 7.8 2 10 2 C12.2 2 14 3.8 14 6 V9" stroke="#002855" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input
                type={showPassword ? "text" : "password"}
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M2 10 C2 10 5 4 10 4 C15 4 18 10 18 10 C18 10 15 16 10 16 C5 16 2 10 2 10 Z" stroke="#6B7280" strokeWidth="1.5"/>
                    <circle cx="10" cy="10" r="2.5" stroke="#6B7280" strokeWidth="1.5"/>
                    <line x1="3" y1="3" x2="17" y2="17" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M2 10 C2 10 5 4 10 4 C15 4 18 10 18 10 C18 10 15 16 10 16 C5 16 2 10 2 10 Z" stroke="#6B7280" strokeWidth="1.5"/>
                    <circle cx="10" cy="10" r="2.5" stroke="#6B7280" strokeWidth="1.5"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="forgot-password-container">
            <a href="#forgot" className="forgot-password-link">Mot de passe oublié ?</a>
          </div>

          <button type="submit" className="submit-button">
            Se connecter
          </button>
        </form>

        {/* Divider */}
        <div className="divider">
          <span className="divider-text">OU</span>
        </div>

        {/* Social Login Buttons */}
        <div className="social-buttons">
          <button className="social-button google-button" onClick={handleGoogleLogin}>
            <svg className="social-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M18.17 8.36H10V11.82H14.67C14.34 13.55 12.89 14.64 11 14.64C8.73 14.64 6.91 12.82 6.91 10.55C6.91 8.28 8.73 6.45 11 6.45C12.05 6.45 13 6.82 13.73 7.45L16.18 5C14.82 3.73 12.99 3 11 3C6.86 3 3.5 6.36 3.5 10.5C3.5 14.64 6.86 18 11 18C14.82 18 18 15.09 18 10.5C18 9.77 17.91 9.05 17.73 8.36H18.17Z" fill="#002855"/>
            </svg>
            Continuer avec Google
          </button>

          <button className="social-button apple-button" onClick={handleAppleLogin}>
            <svg className="social-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15.5 18C14.5 18.5 13.5 18 13 17.5C12.4 17 11.9 17 11.3 17.5C10.4 18.1 9.7 18 9 17.5C7.3 16 6 13.5 6 11C6 8.2 7.9 6.8 9.5 6.8C10.3 6.8 10.9 7.2 11.4 7.5C11.8 7.7 12.3 8 12.9 8C13.4 8 13.8 7.8 14.2 7.6C14.8 7.3 15.5 6.9 16.3 7C17.6 7.1 18.5 7.7 19 8.8C16.9 10.1 17.3 13 19.2 13.9C18.8 15 18.2 16.1 17.5 17.2C16.9 18 16.2 18.5 15.5 18ZM13 2C13.2 3.5 12.5 5 11.5 5.9C10.4 6.9 8.9 7.5 7.5 7.4C7.3 5.9 8.1 4.4 9.1 3.5C10.2 2.5 11.8 1.9 13 2Z" fill="#002855"/>
            </svg>
            Continuer avec Apple
          </button>
        </div>

        {/* Sign Up Link */}
        <div className="signup-container">
          <p className="signup-text">
            Vous n'avez pas de compte ? <a href="#signup" className="signup-link">S'inscrire</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginScreen;
