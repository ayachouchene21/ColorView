import React, { useState } from 'react';
import './ColorBlindnessSelection.css';

function ColorBlindnessSelection() {
  const [selectedType, setSelectedType] = useState(null);

  const colorBlindnessTypes = [
    {
      id: 'protanopia',
      name: 'Protanopie',
      description: 'Difficulté à percevoir le rouge',
      colorPair: 'Rouge-Vert',
      color: '#FF4444',
      icon: '✓'
    },
    {
      id: 'deuteranopia',
      name: 'Deutéranopie',
      description: 'Difficulté à percevoir le vert',
      colorPair: 'Rouge-Vert',
      color: '#00C853',
      icon: '✓'
    },
    {
      id: 'tritanopia',
      name: 'Tritanopie',
      description: 'Difficulté à percevoir le bleu',
      colorPair: 'Bleu-Jaune',
      color: '#2196F3',
      icon: '✓'
    }
  ];

  const handleSelect = (typeId) => {
    setSelectedType(typeId);
    console.log('Selected type:', typeId);
  };

  const handleSkip = () => {
    console.log('User chose to skip');
  };

  const handleBack = () => {
    console.log('Go back');
  };

  return (
    <div className="colorblind-selection-screen">
      <div className="colorblind-container">
       

        {/* Header */}
        <div className="colorblind-header">
          <div className="header-content">
            <h1 className="colorblind-title">Sélectionnez votre type de daltonisme</h1>
          </div>
        </div>

        {/* Color Blindness Type Cards */}
        <div className="type-cards">
          {colorBlindnessTypes.map((type) => (
            <div
              key={type.id}
              className={`type-card ${selectedType === type.id ? 'selected' : ''}`}
              onClick={() => handleSelect(type.id)}
            >
              <div className="card-content">
                <div className="checkbox-icon" style={{ backgroundColor: type.color }}>
                  {selectedType === type.id && (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10L8 14L16 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <div className="card-text">
                  <h3 className="type-name">{type.name}</h3>
                  <p className="type-description">{type.description}</p>
                  <p className="type-color-pair">{type.colorPair}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info text */}
        <p className="info-text">Vous pourrez modifier ce choix dans les paramètres</p>

        {/* Skip button */}
        <button className="skip-button" onClick={handleSkip}>
          Confirmer 
        </button>
      </div>
    </div>
  );
}

export default ColorBlindnessSelection;
