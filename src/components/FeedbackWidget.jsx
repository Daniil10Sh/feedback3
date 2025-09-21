import React, { useState } from 'react';
import './FeedbackWidget.css';

const FeedbackWidget = () => {
  const [feedback, setFeedback] = useState({
    good: 0,
    neutral: 0,
    bad: 0
  });

  const handleFeedback = (type) => {
    setFeedback(prevFeedback => ({
      ...prevFeedback,
      [type]: prevFeedback[type] + 1
    }));
  };

  const getTotalFeedback = () => {
    return feedback.good + feedback.neutral + feedback.bad;
  };

  const getPositivePercentage = () => {
    const total = getTotalFeedback();
    if (total === 0) return 0;
    return Math.round((feedback.good / total) * 100);
  };

  return (
    <div className="feedback-widget">
      <h2>Please leave feedback</h2>
      
      <div className="feedback-buttons">
        <button 
          className="feedback-btn good" 
          onClick={() => handleFeedback('good')}
        >
          Good
        </button>
        <button 
          className="feedback-btn neutral" 
          onClick={() => handleFeedback('neutral')}
        >
          Neutral
        </button>
        <button 
          className="feedback-btn bad" 
          onClick={() => handleFeedback('bad')}
        >
          Bad
        </button>
      </div>

      <div className="statistics">
        <h3>Statistics</h3>
        {getTotalFeedback() === 0 ? (
          <p>No feedback given yet</p>
        ) : (
          <div className="stats-list">
            <div className="stat-item">
              <span className="stat-label">Good:</span>
              <span className="stat-value">{feedback.good}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Neutral:</span>
              <span className="stat-value">{feedback.neutral}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Bad:</span>
              <span className="stat-value">{feedback.bad}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Total:</span>
              <span className="stat-value">{getTotalFeedback()}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Positive:</span>
              <span className="stat-value">{getPositivePercentage()}%</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackWidget;