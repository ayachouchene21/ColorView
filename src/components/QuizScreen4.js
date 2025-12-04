import React, { useState } from 'react';
import './QuizScreen4.css';

function QuizScreen4() {
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const quizData = {
    title: 'Éducation',
    currentQuestion: 4,
    totalQuestions: 5,
    score: 3,
    shape: { type: 'star', color: '#FF9800' },
    question: 'Quelle est la couleur de l\'étoile ?',
    answers: [
      { id: 1, text: 'Orange', isCorrect: true },
      { id: 2, text: 'Jaune', isCorrect: false },
      { id: 3, text: 'Rouge', isCorrect: false },
      { id: 4, text: 'Marron', isCorrect: false }
    ]
  };

  const handleAnswerSelect = (answerId) => {
    setSelectedAnswer(answerId);
    console.log('Selected answer:', answerId);
  };

  const handleBack = () => {
    console.log('Go back');
  };

  return (
    <div className="quiz-screen">
      <div className="quiz-container">
        <div className="quiz-header">
          <button className="quiz-back-button" onClick={handleBack} aria-label="Retour">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="quiz-header-info">
            <h1 className="quiz-title">{quizData.title}</h1>
            <p className="quiz-progress">Question {quizData.currentQuestion} sur {quizData.totalQuestions}</p>
          </div>
          <div className="quiz-score">
            <span className="score-label">Score:</span>
            <span className="score-value">{quizData.score}</span>
          </div>
        </div>

        <div className="quiz-content">
          <div className="quiz-image-container">
            <svg className="quiz-shape" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <polygon points="200,50 235,160 350,175 270,250 290,365 200,305 110,365 130,250 50,175 165,160" fill={quizData.shape.color} />
            </svg>
          </div>

          <div className="quiz-question-container">
            <div className="question-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8" stroke="#002855" strokeWidth="2"/>
                <path d="M10 7L10 10" stroke="#002855" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="10" cy="13" r="1" fill="#002855"/>
              </svg>
            </div>
            <p className="quiz-question">{quizData.question}</p>
          </div>

          <div className="quiz-answers">
            {quizData.answers.map((answer) => (
              <button
                key={answer.id}
                className={`quiz-answer ${selectedAnswer === answer.id ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(answer.id)}
              >
                {answer.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizScreen4;
