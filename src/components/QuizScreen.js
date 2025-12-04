import React, { useState } from 'react';
import './QuizScreen.css';

function QuizScreen() {
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // Sample quiz data - replace with actual data
  const quizData = {
    title: 'Éducation',
    currentQuestion: 1,
    totalQuestions: 5,
    score: 0,
    shape: { type: 'circle', color: '#FF4444' },
    question: 'Quelle est la couleur du cercle ?',
    answers: [
      { id: 1, text: 'Rouge', isCorrect: true },
      { id: 2, text: 'Vert', isCorrect: false },
      { id: 3, text: 'Bleu', isCorrect: false },
      { id: 4, text: 'Jaune', isCorrect: false }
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
        {/* Header */}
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

        {/* Quiz Content */}
        <div className="quiz-content">
          {/* Shape */}
          <div className="quiz-image-container">
            <svg className="quiz-shape" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <circle cx="200" cy="200" r="150" fill={quizData.shape.color} />
            </svg>
          </div>

          {/* Question */}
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

          {/* Answers */}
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

export default QuizScreen;
