import React, { useState } from 'react';
import './Progression.css';

function Progression() {
  const [selectedWeek, setSelectedWeek] = useState(null);

  const stats = {
    exercicesCompletes: 42,
    precision: 87,
    serie: 5,
    tempsTotal: 12
  };

  const weeklyProgress = [
    { day: 'Lu', completed: true },
    { day: 'Ma', completed: true },
    { day: 'Me', completed: true },
    { day: 'Je', completed: true },
    { day: 'Ve', completed: false },
    { day: 'Sa', completed: false },
    { day: 'Di', completed: false }
  ];

  const achievements = [
    {
      id: 1,
      title: 'Premier pas',
      description: 'Terminer votre premier exercice',
      completed: true,
      icon: '🏆'
    },
    {
      id: 2,
      title: 'Expert des couleurs',
      description: 'Compléter 50 exercices',
      completed: true,
      icon: '🎯'
    },
    {
      id: 3,
      title: 'Persévérant',
      description: '7 jours consécutifs d\'exercices',
      completed: false,
      icon: '🔥'
    }
  ];

  const handleBack = () => {
    console.log('Go back');
  };

  return (
    <div className="progression-container">
      <div className="progression-wrapper">
        {/* Header */}
        <div className="progression-header">
          <button className="back-button" onClick={handleBack} aria-label="Retour">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="header-text">
            <h1>Progression</h1>
            <p className="header-subtitle">Suivez votre évolution</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 11L12 14L22 4" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 12V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H16" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Exercices complétés</p>
              <p className="stat-value">{stats.exercicesCompletes}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 12L11 14L15 10" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="12" r="9" stroke="#8B5CF6" strokeWidth="2"/>
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Précision</p>
              <p className="stat-value">{stats.precision}%</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Série</p>
              <p className="stat-value">{stats.serie} jours</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#10B981" strokeWidth="2"/>
                <path d="M12 6V12L16 14" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="stat-content">
              <p className="stat-label">Temps total</p>
              <p className="stat-value">{stats.tempsTotal} heures</p>
            </div>
          </div>
        </div>

        {/* Weekly Progress */}
        <div className="section">
          <h2 className="section-title">Progression hebdomadaire</h2>
          <div className="weekly-progress">
            {weeklyProgress.map((day, index) => (
              <div key={index} className="day-item">
                <div className={`day-circle ${day.completed ? 'completed' : ''}`}>
                  {day.completed && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <p className="day-label">{day.day}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="section">
          <h2 className="section-title">Réalisations</h2>
          <div className="achievements-list">
            {achievements.map((achievement) => (
              <div key={achievement.id} className={`achievement-card ${achievement.completed ? 'completed' : 'locked'}`}>
                <div className="achievement-icon">
                  {achievement.completed ? (
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill="#1E3A8A"/>
                      <path d="M8 12L11 15L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill="#9CA3AF"/>
                      <path d="M12 8V12M12 16H12.01" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  )}
                </div>
                <div className="achievement-content">
                  <h3 className="achievement-title">{achievement.title}</h3>
                  <p className="achievement-description">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Progression;
