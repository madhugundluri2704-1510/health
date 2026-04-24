import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { resetPassword, users } = useAuth();
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    const userExists = users.some(u => u.username === username);
    if (userExists) {
      setStep(2);
      setError('');
    } else {
      setError('Username not found');
    }
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      return setError('Passwords do not match');
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const result = resetPassword(username, newPassword);
      if (result.success) {
        setStep(3);
      } else {
        setError(result.message);
        setIsSubmitting(false);
      }
    }, 800);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">🔒</div>
          <h1>Password Recovery</h1>
          <p>
            {step === 1 && "Enter your username to reset your password"}
            {step === 2 && "Create a new secure password"}
            {step === 3 && "Password updated successfully"}
          </p>
        </div>

        {step === 1 && (
          <form onSubmit={handleVerify} className="login-form">
            {error && <div className="login-error">{error}</div>}
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
              />
            </div>
            <button type="submit" className="login-submit-btn">Verify User</button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleReset} className="login-form">
            {error && <div className="login-error">{error}</div>}
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
              />
            </div>
            <button type="submit" className={`login-submit-btn ${isSubmitting ? 'loading' : ''}`} disabled={isSubmitting}>
              {isSubmitting ? <span className="spinner"></span> : 'Reset Password'}
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="login-success-view">
            <div className="success-icon">✅</div>
            <p>Your password has been reset. You can now log in with your new password.</p>
            <Link to="/login" className="login-submit-btn" style={{ textDecoration: 'none', textAlign: 'center' }}>
              Back to Login
            </Link>
          </div>
        )}

        {step !== 3 && (
          <div className="login-footer-links">
            <p>Remembered your password? <Link to="/login">Back to Login</Link></p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
