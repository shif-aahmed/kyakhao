import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ChangePassword.css';
import logoImage from '../assets/logo.png';

const ChangePassword = () => {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [userEmail, setUserEmail] = useState('dummyuser@example.com'); // Mock email

  useEffect(() => {
    // Dummy authentication check
    const isSignedIn = true; // Replace with false to test redirect
    if (!isSignedIn) {
      navigate('/signin', { replace: true, state: { from: '/change-password' } });
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters long');
      return;
    }

    if (currentPassword === newPassword) {
      setError('New password must be different from current password');
      return;
    }

    setIsSubmitting(true);

    // Dummy password change simulation
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/profile', { replace: true });
      }, 2000);
    }, 1000);
  };

  return (
    <div className="change-password-page">
      <div className="change-password-container">
        <button className="change-password-back-btn" onClick={() => navigate('/profile', { replace: true })}>
          ← Back
        </button>

        <div className="change-password-logo">
          <img src={logoImage} alt="Logo" />
        </div>

        <h1 className="change-password-title">Change Password</h1>
        <p className="change-password-instruction">
          Enter your current password and choose a new password to update your account security.
        </p>

        {userEmail && <p className="change-password-email">{userEmail}</p>}

        {success && <div className="change-password-success">Password changed successfully! Redirecting...</div>}
        {error && <div className="change-password-error">{error}</div>}

        {!success && (
          <form className="change-password-form" onSubmit={handleSubmit}>
            {/* Current Password */}
            <input
              type={showCurrentPassword ? 'text' : 'password'}
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            {/* New Password */}
            <input
              type={showNewPassword ? 'text' : 'password'}
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            {/* Confirm Password */}
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Changing Password...' : 'Change Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ChangePassword;