import { useState } from 'react';
import { quizQuestions, calculateScore, getQuizFeedback } from '../../utils/quizData';
import PuzzleRank from '../PuzzleRank/PuzzleRank';
import './Quiz.css';
import { quizStorage } from '../../utils/storage';


const saveScore = (finalScore) => {
  quizStorage.saveScore(finalScore, quizQuestions.length);
};

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const question = quizQuestions[currentQuestion];

  const handleAnswer = (answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const finalScore = calculateScore(newAnswers, quizQuestions);
      setScore(finalScore);
      setShowResults(true);
      saveScore(finalScore);
    }
  };

  const saveScore = (finalScore) => {
    const leaderboard = JSON.parse(localStorage.getItem('quiz-leaderboard') || '[]');
    const newEntry = {
      score: finalScore,
      date: new Date().toISOString(),
      totalQuestions: quizQuestions.length
    };
    leaderboard.push(newEntry);
    leaderboard.sort((a, b) => b.score - a.score);
    localStorage.setItem('quiz-leaderboard', JSON.stringify(leaderboard.slice(0, 5)));
  };

  const renderQuestion = () => {
    if (!question) return null;

    switch (question.type) {
      case 'multiple-choice':
        return (
          <div className="question-multiple-choice">
            {question.options.map((option, index) => (
              <button
                key={index}
                className="option-btn"
                onClick={() => handleAnswer(index)}
              >
                {option}
              </button>
            ))}
          </div>
        );

      case 'true-false':
        return (
          <div className="question-true-false">
            <button className="option-btn" onClick={() => handleAnswer(true)}>
              True
            </button>
            <button className="option-btn" onClick={() => handleAnswer(false)}>
              False
            </button>
          </div>
        );

      case 'ranking':
        return (
          <PuzzleRank
            items={question.items}
            onComplete={(order) => handleAnswer(order)}
          />
        );

      default:
        return null;
    }
  };

  if (showResults) {
    const feedback = getQuizFeedback(score, quizQuestions.length);
    return (
      <div className="quiz-results">
        <div className="results-card card">
          <h2>Quiz Complete!</h2>
          <div className="score-display">
            <div className="score-circle">
              <span className="score-number">{score}</span>
              <span className="score-total">/ {quizQuestions.length * 10}</span>
            </div>
          </div>
          <h3>{feedback.title}</h3>
          <p>{feedback.message}</p>
          
          <div className="feedback-tips">
            <h4>Next Steps:</h4>
            <ul>
              {feedback.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="results-actions">
            <button 
              className="btn btn-primary"
              onClick={() => {
                setCurrentQuestion(0);
                setAnswers([]);
                setShowResults(false);
              }}
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!question) {
    return <div>No questions available</div>;
  }

  return (
    <div className="quiz-container">
      <div className="quiz-progress">
        <div 
          className="quiz-progress-bar"
          style={{ width: `${((currentQuestion) / quizQuestions.length) * 100}%` }}
        ></div>
      </div>

      <div className="question-card card">
        <div className="question-header">
          <span className="question-number">
            Question {currentQuestion + 1} of {quizQuestions.length}
          </span>
        </div>

        <h2 className="question-text">{question.question}</h2>

        {renderQuestion()}
      </div>
    </div>
  );
};

export default Quiz;