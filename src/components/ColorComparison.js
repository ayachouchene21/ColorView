import React, { useState } from 'react';
import './ColorComparison.css';

function ColorComparison() {
  const [selectedType, setSelectedType] = useState('protanopie');

  const colorPairs = {
    protanopie: [
      {
        name: 'Rouge',
        normal: '#DC2626',
        daltonien: '#8B7355',
        normalHex: '#DC2626',
        daltonienHex: '#8B7355'
      },
      {
        name: 'Vert',
        normal: '#16A34A',
        daltonien: '#9B8B5F',
        normalHex: '#16A34A',
        daltonienHex: '#9B8B5F'
      },
      {
        name: 'Bleu',
        normal: '#2563EB',
        daltonien: '#2563EB',
        normalHex: '#2563EB',
        daltonienHex: '#2563EB'
      }
    ],
    deuteranopie: [
      {
        name: 'Rouge',
        normal: '#DC2626',
        daltonien: '#7C6B4F',
        normalHex: '#DC2626',
        daltonienHex: '#7C6B4F'
      },
      {
        name: 'Vert',
        normal: '#16A34A',
        daltonien: '#A89968',
        normalHex: '#16A34A',
        daltonienHex: '#A89968'
      },
      {
        name: 'Bleu',
        normal: '#2563EB',
        daltonien: '#2563EB',
        normalHex: '#2563EB',
        daltonienHex: '#2563EB'
      }
    ],
    tritanopie: [
      {
        name: 'Rouge',
        normal: '#DC2626',
        daltonien: '#DC2626',
        normalHex: '#DC2626',
        daltonienHex: '#DC2626'
      },
      {
        name: 'Vert',
        normal: '#16A34A',
        daltonien: '#16A34A',
        normalHex: '#16A34A',
        daltonienHex: '#16A34A'
      },
      {
        name: 'Bleu',
        normal: '#2563EB',
        daltonien: '#4ADE80',
        normalHex: '#2563EB',
        daltonienHex: '#4ADE80'
      }
    ]
  };

  const handleBack = () => {
    console.log('Go back');
  };

  return (
    <div className="comparison-container">
      <div className="comparison-wrapper">
        {/* Header */}
        <div className="comparison-header">
          <button className="back-button" onClick={handleBack} aria-label="Retour">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="header-text">
            <h1>Comparaison des couleurs</h1>
            <p className="header-subtitle">Vision normale vs Vision daltonienne</p>
          </div>
        </div>

        {/* Info Card */}
        <div className="info-card">
          <p>
            Voici comment les personnes daltoniennes perçoivent les couleurs par 
            rapport aux personnes ayant une vision normale.
          </p>
        </div>

        {/* Type Selector */}
        <div className="type-selector">
          <button 
            className={`type-btn ${selectedType === 'protanopie' ? 'active' : ''}`}
            onClick={() => setSelectedType('protanopie')}
          >
            Protanopie
          </button>
          <button 
            className={`type-btn ${selectedType === 'deuteranopie' ? 'active' : ''}`}
            onClick={() => setSelectedType('deuteranopie')}
          >
            Deutéranopie
          </button>
          <button 
            className={`type-btn ${selectedType === 'tritanopie' ? 'active' : ''}`}
            onClick={() => setSelectedType('tritanopie')}
          >
            Tritanopie
          </button>
        </div>

        {/* Color Comparisons */}
        <div className="comparisons-list">
          {colorPairs[selectedType].map((pair, index) => (
            <div key={index} className="color-comparison-item">
              <h3 className="color-title">{pair.name}</h3>
              
              <div className="comparison-row">
                <div className="vision-column">
                  <p className="vision-label">Vision normale</p>
                  <div 
                    className="color-box" 
                    style={{ backgroundColor: pair.normal }}
                  ></div>
                  <p className="hex-code">{pair.normalHex}</p>
                </div>

                <div className="vision-column">
                  <p className="vision-label">Vision daltonienne</p>
                  <div 
                    className="color-box" 
                    style={{ backgroundColor: pair.daltonien }}
                  ></div>
                  <p className="hex-code">{pair.daltonienHex}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ColorComparison;
