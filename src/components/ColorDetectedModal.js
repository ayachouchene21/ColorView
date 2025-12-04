import React, { useState } from 'react';
import './ColorDetectedModal.css';

function ColorDetectedModal({ color, onClose }) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract RGB values from hex color
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  const rgb = hexToRgb(color);

  // Get color name based on hex (simplified version)
  const getColorName = (hex) => {
    if (!hex || typeof hex !== 'string') return 'Couleur inconnue';
    
    const colorNames = {
      '#FF0000': 'Rouge vif',
      '#FFD700': 'Jaune doré',
      '#00C853': 'Vert émeraude',
      '#FF00FF': 'Magenta',
      '#2196F3': 'Bleu ciel',
      '#FF69B4': 'Rose fuchsia',
      '#FF6B00': 'Orange mandarine',
      '#EC4899': 'Rose fuchsia'
    };
    return colorNames[hex.toUpperCase()] || 'Rose fuchsia';
  };

  const colorName = getColorName(color);

  const handlePlayAudio = () => {
    setIsPlaying(!isPlaying);
    console.log('Play audio:', colorName);
  };

  const handleCapture = () => {
    console.log('Capture color');
  };

  const handleGallery = () => {
    console.log('Open gallery');
  };

  return (
    <div className="color-modal-overlay" onClick={onClose}>
      <div className="color-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Color Preview Large Circle */}
        <div className="color-preview-large" style={{ backgroundColor: color }}></div>

        {/* Color Info Section */}
        <div className="color-info-section">
          <p className="color-label">Couleur détectée</p>
          <h2 className="color-name">{colorName}</h2>

          {/* Color Details Cards */}
          <div className="color-details">
            <div className="color-detail-card hex-card">
              <span className="detail-label">HEX</span>
              <span className="detail-value">{color.toUpperCase()}</span>
            </div>

            <div className="color-detail-grid">
              <div className="color-detail-item">
                <span className="detail-label">R</span>
                <span className="detail-value">{rgb.r}</span>
              </div>
              <div className="color-detail-item">
                <span className="detail-label">G</span>
                <span className="detail-value">{rgb.g}</span>
              </div>
              <div className="color-detail-item">
                <span className="detail-label">B</span>
                <span className="detail-value">{rgb.b}</span>
              </div>
            </div>
          </div>

          {/* Color Swatch */}
          <div className="color-swatch-container">
            <div className="color-swatch" style={{ backgroundColor: color }}></div>
          </div>

          {/* Audio Button */}
          <button className="audio-button" onClick={handlePlayAudio}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 3C6.13 3 3 6.13 3 10C3 13.87 6.13 17 10 17C13.87 17 17 13.87 17 10C17 6.13 13.87 3 10 3ZM10 15C7.24 15 5 12.76 5 10C5 7.24 7.24 5 10 5C12.76 5 15 7.24 15 10C15 12.76 12.76 15 10 15Z" fill="#002855"/>
              <path d="M10 7C8.34 7 7 8.34 7 10C7 11.66 8.34 13 10 13C11.66 13 13 11.66 13 10C13 8.34 11.66 7 10 7Z" fill="#002855"/>
            </svg>
            <span>Lecture audio en cours...</span>
          </button>

          {/* Action Buttons */}
          <div className="modal-actions">
            <button className="action-button capture-btn" onClick={handleCapture}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="4" width="16" height="12" rx="2" stroke="white" strokeWidth="1.5"/>
                <circle cx="10" cy="10" r="3" stroke="white" strokeWidth="1.5"/>
              </svg>
              <span>Capturer</span>
            </button>

            <button className="action-button gallery-btn" onClick={handleGallery}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="2" width="16" height="16" rx="2" stroke="#002855" strokeWidth="1.5"/>
                <circle cx="7" cy="7" r="1.5" fill="#002855"/>
                <path d="M18 13L13 8L3 18" stroke="#002855" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Galerie</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ColorDetectedModal;
