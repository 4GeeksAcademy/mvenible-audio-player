import React from 'react';

const ErrorScreen = ({ error, onRetry }) => {
  return (
    <div className="home">
      <div className="error">
        <h2>{error}</h2>
        <button onClick={onRetry} className="retry-btn">
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorScreen;