import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, AlertCircle, RefreshCw } from 'lucide-react';

const StudentList = ({ refreshTrigger }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:5000/api/students');
      setStudents(response.data);
    } catch (err) {
      setError('Failed to load students. Please ensure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [refreshTrigger]);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>
        <h2 style={{ border: 'none', marginBottom: 0, paddingBottom: 0 }}><Users size={24} /> Registered Students</h2>
        <button onClick={fetchStudents} className="btn" style={{ width: 'auto', padding: '0.5rem', borderRadius: '50%' }} title="Refresh">
          <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {loading ? (
        <div className="empty-state">
          <RefreshCw className="animate-spin" size={40} style={{ margin: '0 auto', marginBottom: '1rem', color: 'var(--primary-color)' }} />
          <p>Loading student records...</p>
        </div>
      ) : error ? (
        <div className="alert alert-error" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertCircle size={20} /> {error}
        </div>
      ) : students.length === 0 ? (
        <div className="empty-state">
          <Users size={48} />
          <h3>No students found</h3>
          <p>Register a student to see them here.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td><span style={{ color: 'var(--text-secondary)' }}>#{student.id}</span></td>
                  <td style={{ fontWeight: 500 }}>{student.name}</td>
                  <td>{student.email}</td>
                  <td><span className="badge">{student.course}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;
