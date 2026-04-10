import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ResetPassword.css';
import logoImage from '../assets/logo.png';

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';
  const preFilledOtp = location.state?.otp || '';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (preFilledOtp && preFilledOtp.length === 6) {
      const otpArray = preFilledOtp.split('').slice(0, 6);
      setOtp(otpArray);
    }
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [preFilledOtp]);

  const handleOtpInputChange = (index, value) => {
    if (value.length > 1) return;
    if (error) setError('');

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];

    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }

    setOtp(newOtp);
    const nextEmptyIndex = newOtp.findIndex((digit, index) => !digit && index >= pastedData.length);
    const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!email.trim()) {
      setError('Email address is required');
      return;
    }

    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter the complete 6-digit OTP code');
      return;
    }

    if (!newPassword || !confirmPassword) {
      setError('Please fill in all password fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setIsSubmitting(true);

    // Simulate success without API
    setTimeout(() => {
      setSuccess(true);
      setIsSubmitting(false);
      setTimeout(() => {
        navigate('/signin', { replace: true });
      }, 2000);
    }, 1000);
  };

  if (!email) {
    return (
      <div className="reset-password-page">
        <div className="reset-password-container">
          <button className="reset-password-back-btn" onClick={() => navigate('/forgot-password', { replace: true })}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <div className="reset-password-logo">
            <img src={logoImage} alt="KyaKhao Logo" className="reset-password-logo-image" />
          </div>

          <h1 className="reset-password-title">Reset Password</h1>
          <p className="reset-password-instruction">
            Email address is required. Please go back to{' '}
            <button 
              type="button"
              className="reset-password-link-btn"
              onClick={() => navigate('/forgot-password', { replace: true })}
            >
              Forgot Password
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="reset-password-page">
      <div className="reset-password-container">
        <button className="reset-password-back-btn" onClick={() => navigate('/forgot-password', { replace: true })}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="reset-password-logo">
          <img src={logoImage} alt="KyaKhao Logo" className="reset-password-logo-image" />
        </div>

        <h1 className="reset-password-title">Reset Password</h1>

        <p className="reset-password-instruction">Enter the OTP code sent to</p>
        <p className="reset-password-email">{email}</p>

        {success && (
          <div className="reset-password-success">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Password reset successfully! Redirecting to sign in...</span>
          </div>
        )}

        {error && (
          <div className="reset-password-error">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>{error}</span>
          </div>
        )}

        {!success && (
          <form className="reset-password-form" onSubmit={handleSubmit}>
            <div className="reset-password-otp-section">
              <label className="reset-password-field-label">OTP Code</label>
              <div className="reset-password-inputs">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]"
                    maxLength="1"
                    className="reset-password-input"
                    value={digit}
                    onChange={(e) => handleOtpInputChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    onPaste={handleOtpPaste}
                    autoComplete="off"
                  />
                ))}
              </div>
            </div>

            <div className="reset-password-field-group">
              <label htmlFor="newPassword" className="reset-password-field-label">New Password</label>
              <div className="reset-password-password-container">
                <input
                  type={showPassword ? "text" : "password"}
                  id="newPassword"
                  className="reset-password-field-input"
                  placeholder="Enter your new password (min. 6 characters)"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="reset-password-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="reset-password-field-group">
              <label htmlFor="confirmPassword" className="reset-password-field-label">Confirm New Password</label>
              <div className="reset-password-password-container">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  className="reset-password-field-input"
                  placeholder="Re-enter your new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="reset-password-password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button type="submit" className="reset-password-submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Resetting Password...' : 'Reset Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;