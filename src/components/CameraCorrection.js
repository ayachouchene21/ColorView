import React, { useState, useRef, useEffect } from 'react';
import './CameraCorrection.css';
import ColorDetectedModal from './ColorDetectedModal';

function CameraCorrection() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [colorBlindType, setColorBlindType] = useState('protanopia');
  const [selectedColor, setSelectedColor] = useState(null);
  const [detectedColors, setDetectedColors] = useState([
    { id: 1, color: '#FF0000', position: { top: '20%', left: '15%' } },
    { id: 2, color: '#FFD700', position: { top: '30%', left: '30%' } },
    { id: 3, color: '#00C853', position: { top: '35%', left: '45%' } },
    { id: 4, color: '#FF00FF', position: { top: '50%', left: '25%' } },
    { id: 5, color: '#2196F3', position: { top: '65%', left: '10%' } },
    { id: 6, color: '#FF69B4', position: { top: '70%', left: '35%' } },
    { id: 7, color: '#FF6B00', position: { top: '80%', left: '45%' } }
  ]);
  const videoRef = useRef(null);

  const handleBack = () => {
    console.log('Go back');
  };

  const handleCameraToggle = () => {
    setIsStreaming(!isStreaming);
  };

  const handleSettings = () => {
    console.log('Open settings');
  };

  const handleCapture = () => {
    console.log('Capture photo');
  };

  const handleGallery = () => {
    console.log('Open gallery');
  };

  const handleFlash = () => {
    console.log('Toggle flash');
  };

  return (
    <div className="camera-correction-screen">
      <div className="camera-container">
        {/* Header */}
        <div className="camera-header">
          <button className="camera-back-button" onClick={handleBack} aria-label="Retour">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="camera-title-container">
            <h1 className="camera-title">Filtre actif: Protanopie</h1>
          </div>
          <div className="camera-header-buttons">
            <button className="camera-icon-button" onClick={handleCameraToggle} aria-label="Toggle camera">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="6" width="18" height="12" rx="2" stroke="white" strokeWidth="2"/>
                <circle cx="12" cy="12" r="3" stroke="white" strokeWidth="2"/>
              </svg>
            </button>
            <button className="camera-icon-button" onClick={handleSettings} aria-label="Settings">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="3" stroke="white" strokeWidth="2"/>
                <path d="M12 3V5M12 19V21M21 12H19M5 12H3M18.36 5.64L16.95 7.05M7.05 16.95L5.64 18.36M18.36 18.36L16.95 16.95M7.05 7.05L5.64 5.64" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Camera View with Gradient Background */}
        <div className="camera-view">
          <div className="camera-gradient-background"></div>
          
          {/* Detected Color Dots */}
          <div className="color-dots-overlay">
            {detectedColors.map((item) => (
              <div
                key={item.id}
                className="color-dot"
                style={{
                  backgroundColor: item.color,
                  top: item.position.top,
                  left: item.position.left
                }}
                onClick={() => setSelectedColor(item.color)}
              />
            ))}
          </div>

          {/* Bottom Instructions */}
          <div className="camera-instructions">
            <p>Touchez une couleur pour l'identifier</p>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="camera-controls">
          <button className="control-button" onClick={handleFlash} aria-label="Flash">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </button>

          <button className="capture-button" onClick={handleCapture} aria-label="Capture">
            <div className="capture-button-inner"></div>
          </button>

          <button className="control-button" onClick={handleGallery} aria-label="Gallery">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="white" strokeWidth="2"/>
              <circle cx="8.5" cy="8.5" r="1.5" fill="white"/>
              <path d="M21 15L16 10L5 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Color Detection Modal */}
      {selectedColor && (
        <ColorDetectedModal 
          color={selectedColor} 
          onClose={() => setSelectedColor(null)} 
        />
      )}
    </div>
  );
}

export default CameraCorrection;
