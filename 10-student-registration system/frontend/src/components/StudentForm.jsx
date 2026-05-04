import React, { useState } from 'react';
import axios from 'axios';
import { UserPlus, Loader2 } from 'lucide-react';

const StudentForm = ({ onStudentAdded }) => {
  const initialFormData = {
    name: '',
    email: '',
    course: ''
  };
  const [data, setData] = useState(initialFormData);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await axios.post('http://localhost:5000/api/students', data);
      setStatus({ type: 'success', message: 'Student registered successfully!' });
      setData({ name: '', email: '', course: '' });
      if (onStudentAdded) {
        onStudentAdded(response.data);
      }
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: error.response?.data?.error || 'Failed to register student. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2><UserPlus size={24} /> Register Student</h2>
      
      {status.message && (
        <div className={`alert alert-${status.type}`}>
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-control"
            value={data.name}
            onChange={handleChange}
            placeholder="e.g. John Doe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            value={data.email}
            onChange={handleChange}
            placeholder="e.g. john@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="course">Course</label>
          <select
            id="course"
            name="course"
            className="form-control"
            value={data.course}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select a course</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Data Science">Data Science</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
            <option value="Cyber Security">Cyber Security</option>
          </select>
        </div>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? (
            <><Loader2 className="animate-spin" size={20} /> Registering...</>
          ) : (
            'Register Student'
          )}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
