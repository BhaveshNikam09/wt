import React, { useState, useEffect } from 'react';
import Student from './components/Student';
import './index.css';

function App() {
  const [marks, setMarks] = useState({
    subject1: { name: 'Web Technology', mse: 25, ese: 62 },
    subject2: { name: 'Database Management', mse: 22, ese: 55 },
    subject3: { name: 'Software Engineering', mse: 20, ese: 50 },
    subject4: { name: 'Computer Networks', mse: 28, ese: 65 },
  });

  const [studentInfo, setStudentInfo] = useState({
    name: 'Anjali Sharma',
    course: 'B.Tech Information Technology',
  });

  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Example API URL - Adjust this to your local server path (e.g. XAMPP htdocs path)
  // If running via PHP built-in server in backend folder, e.g., php -S localhost:8000
  const API_URL = 'http://localhost:8000/api.php';

  // Fetch initial data from PHP MySQL Backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        const json = await response.json();
        if (json.status === 'success' && json.data) {
          setStudentInfo({
            name: json.data.student_name,
            course: json.data.course,
          });
          setMarks(json.data.marks);
        }
      } catch (error) {
        console.log("Could not fetch data from database, using defaults.");
      }
    };
    fetchData();
  }, []);

  const handleMarkChange = (subject, type, value) => {
    let numValue = Number(value);
    
    // Validate inputs bounds based on type
    if (type === 'mse' && numValue > 30) numValue = 30;
    if (type === 'ese' && numValue > 70) numValue = 70;
    if (numValue < 0) numValue = 0;

    setMarks(prev => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        [type]: numValue
      }
    }));
  };

  const saveToDatabase = async () => {
    setIsLoading(true);
    setStatusMessage('');
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          student_name: studentInfo.name,
          course: studentInfo.course,
          marks: marks
        })
      });
      
      const result = await response.json();
      if (result.status === 'success') {
        setStatusMessage('✅ ' + result.message);
      } else {
        setStatusMessage('❌ ' + result.message);
      }
    } catch (error) {
      setStatusMessage('❌ Failed to connect to PHP backend.');
    } finally {
      setIsLoading(false);
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };

  return (
    <div className="layout-wrapper">
      <header className="main-header">
        <h1>Academic Portal</h1>
        <p>Semester Result Generation</p>
      </header>
      
      <main className="content-grid">
        <section className="control-panel">
          <div className="panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2>Edit Marks</h2>
              <p className="subtitle">Update scores to see dynamic changes</p>
            </div>
            <button 
              onClick={saveToDatabase} 
              disabled={isLoading}
              style={{
                backgroundColor: 'var(--primary)',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              {isLoading ? 'Saving...' : 'Save to DB'}
            </button>
          </div>
          
          {statusMessage && (
            <div style={{ padding: '0.75rem', marginBottom: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '6px', fontSize: '0.9rem' }}>
              {statusMessage}
            </div>
          )}

          <div className="marks-form">
            {Object.entries(marks).map(([key, data]) => (
              <div key={key} className="form-group">
                <label className="subject-label">{data.name}</label>
                <div className="input-row">
                  <div className="input-wrapper">
                    <span className="input-addon">MSE</span>
                    <input
                      type="number"
                      value={data.mse}
                      onChange={(e) => handleMarkChange(key, 'mse', e.target.value)}
                      max="30"
                      min="0"
                    />
                  </div>
                  <div className="input-wrapper">
                    <span className="input-addon">ESE</span>
                    <input
                      type="number"
                      value={data.ese}
                      onChange={(e) => handleMarkChange(key, 'ese', e.target.value)}
                      max="70"
                      min="0"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <section className="preview-panel">
          <Student 
            name={studentInfo.name} 
            course={studentInfo.course} 
            marks={marks} 
          />
        </section>
      </main>
    </div>
  );
}

export default App;
