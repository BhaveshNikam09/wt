import React from 'react';
import Result from './Result';

function Student({ name, course, marks }) {
  return (
    <div className="report-card">
      <div className="report-header">
        <div className="institute-badge">
          <span className="badge-text">VIT</span>
        </div>
        <div className="student-details">
          <h2>{name}</h2>
          <p className="course-name">{course}</p>
        </div>
      </div>
      
      <div className="marks-table-wrapper">
        <table className="marks-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>MSE <span className="weightage">(30%)</span></th>
              <th>ESE <span className="weightage">(70%)</span></th>
              <th className="align-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(marks).map(([key, data]) => (
              <tr key={key}>
                <td className="subject-name">{data.name}</td>
                <td>{data.mse}</td>
                <td>{data.ese}</td>
                <td className="align-right font-medium">{data.mse + data.ese}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Result marks={marks} />
    </div>
  );
}

export default Student;
