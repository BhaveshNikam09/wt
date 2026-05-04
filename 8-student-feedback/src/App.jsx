import { useState, useRef, useEffect } from 'react';
import './index.css';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    course: '',
    rating: '5',
    comment: ''
  });
  const [errors, setErrors] = useState({});
  const nameInputRef = useRef(null);

  // Auto-focus the name input when the component mounts
  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.course.trim()) newErrors.course = 'Course/Session is required';
    if (!formData.comment.trim()) newErrors.comment = 'Feedback comment is required';
    else if (formData.comment.trim().length < 10) newErrors.comment = 'Comment must be at least 10 characters';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const newFeedback = {
        ...formData,
        id: Date.now(),
        date: new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };
      
      setFeedbacks([newFeedback, ...feedbacks]);
      setFormData({ name: '', course: '', rating: '5', comment: '' });
      
      // Use useRef to refocus the name input after submission
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      }
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Feedback Portal</h1>
        <p>Help us improve your learning experience</p>
      </header>

      <main className="main-content">
        <section className="form-section">
          <div className="card form-card">
            <h2>Submit Feedback</h2>
            <form onSubmit={handleSubmit} className="feedback-form" noValidate>
              
              <div className="form-group">
                <label htmlFor="name">Full Name <span className="required">*</span></label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  ref={nameInputRef}
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={errors.name ? 'input-error' : ''}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="course">Course / Session <span className="required">*</span></label>
                <input
                  type="text"
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  placeholder="e.g., Introduction to React"
                  className={errors.course ? 'input-error' : ''}
                />
                {errors.course && <span className="error-message">{errors.course}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="rating">Overall Rating</label>
                <div className="rating-container">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <label key={num} className={`rating-label ${formData.rating == num ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="rating"
                        value={num}
                        checked={formData.rating == num}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <span className="rating-star">★</span>
                      <span className="rating-number">{num}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="comment">Your Feedback <span className="required">*</span></label>
                <textarea
                  id="comment"
                  name="comment"
                  value={formData.comment}
                  onChange={handleInputChange}
                  placeholder="Tell us what you liked and what we can improve..."
                  rows="4"
                  className={errors.comment ? 'input-error' : ''}
                />
                {errors.comment && <span className="error-message">{errors.comment}</span>}
              </div>

              <button type="submit" className="submit-btn">
                Submit Feedback
              </button>
            </form>
          </div>
        </section>

        <section className="feedback-section">
          <div className="card feedback-card">
            <h2>Recent Submissions ({feedbacks.length})</h2>
            
            {feedbacks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">💬</div>
                <p>No feedback submitted yet. Be the first to share your thoughts!</p>
              </div>
            ) : (
              <ul className="feedback-list">
                {feedbacks.map((feedback) => (
                  <li key={feedback.id} className="feedback-item">
                    <div className="feedback-header">
                      <div className="feedback-author-info">
                        <div className="avatar">{feedback.name.charAt(0).toUpperCase()}</div>
                        <div>
                          <h3 className="feedback-author">{feedback.name}</h3>
                          <span className="feedback-course">{feedback.course}</span>
                        </div>
                      </div>
                      <div className="feedback-meta">
                        <div className="feedback-rating">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span key={i} className={`star ${i < feedback.rating ? 'filled' : 'empty'}`}>
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="feedback-date">{feedback.date}</span>
                      </div>
                    </div>
                    <p className="feedback-comment">{feedback.comment}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
