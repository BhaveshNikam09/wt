import React from 'react';

function Result({ marks }) {
  const calculateTotal = () => {
    let total = 0;
    Object.values(marks).forEach(subject => {
      total += (subject.mse + subject.ese);
    });
    return total;
  };

  const calculatePercentage = () => {
    const total = calculateTotal();
    const maxMarks = Object.keys(marks).length * 100;
    return (total / maxMarks) * 100;
  };

  const getStatus = () => {
    const percentage = calculatePercentage();
    // Passing criteria: 40% overall and minimum 40 in each subject
    let hasFailedSubject = false;
    Object.values(marks).forEach(subject => {
      if ((subject.mse + subject.ese) < 40) {
        hasFailedSubject = true;
      }
    });

    if (hasFailedSubject || percentage < 40) {
      return 'Fail';
    }
    return 'Pass';
  };

  const status = getStatus();

  return (
    <div className="result-container">
      <div className="metrics-group">
        <div className="metric">
          <span className="metric-label">Grand Total</span>
          <span className="metric-value">{calculateTotal()} <small>/ 400</small></span>
        </div>
        <div className="metric">
          <span className="metric-label">Percentage</span>
          <span className="metric-value">{calculatePercentage().toFixed(1)}%</span>
        </div>
      </div>
      
      <div className="status-section">
        <div className={`status-pill ${status.toLowerCase()}`}>
          {status === 'Pass' ? '🎉 Passed' : '⚠️ Failed'}
        </div>
      </div>
    </div>
  );
}

export default Result;
