import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import { GraduationCap } from 'lucide-react';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleStudentAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '1rem', borderRadius: '50%', boxShadow: '0 4px 6px rgba(79, 70, 229, 0.3)' }}>
            <GraduationCap size={40} />
          </div>
        </div>
        <h1>Student Registration System</h1>
        <p>Manage student enrollments securely and efficiently.</p>
      </header>

      <main className="main-content">
        <div className="sidebar">
          <StudentForm onStudentAdded={handleStudentAdded} />
        </div>
        <div className="main-view">
          <StudentList refreshTrigger={refreshTrigger} />
        </div>
      </main>
    </div>
  );
}

export default App;
