import React from 'react';
import './PredictionResult.css';

function PredictionResult({ prediction }) {
  const { fruit_type, confidence, probabilities, message } = prediction;

  return (
    <div className="prediction-result">
      <div className="result-header">
        <h2>Prediction Result ✨</h2>
      </div>

      {message && (
        <div className="info-message">
          <p>{message}</p>
        </div>
      )}

      <div className="fruit-card">
        <div className="fruit-emoji">🍎</div>
        <h3 className="fruit-type">{fruit_type || 'N/A'}</h3>
        {confidence !== undefined && (
          <div className="confidence">
            <span>Confidence:</span>
            <span className="confidence-value">
              {(confidence * 100).toFixed(2)}%
            </span>
          </div>
        )}
      </div>

      {probabilities && Object.keys(probabilities).length > 0 && (
        <div className="probabilities">
          <h4>Probability Distribution:</h4>
          <div className="probability-list">
            {Object.entries(probabilities)
              .sort(([, a], [, b]) => b - a)
              .map(([fruit, prob]) => (
                <div key={fruit} className="probability-item">
                  <span className="fruit-name">{fruit}</span>
                  <div className="probability-bar-container">
                    <div
                      className="probability-bar"
                      style={{ width: `${(prob * 100).toFixed(1)}%` }}
                    />
                    <span className="probability-value">
                      {(prob * 100).toFixed(2)}%
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PredictionResult;
