import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './OTPVerification.css';
import logoImage from '../../assets/logo.png';
import { verifyOTP, sendOTP } from '../../services/authService';

const OTPVerification = ({ isOpen, onClose, userEmail = "john.jerry@gmail.com", redirectTo = '/', otpType = 'signup' }) => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0); // seconds remaining
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockTime, setBlockTime] = useState(0);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (isOpen) {
      // Reset states when modal opens
      setOtp(['', '', '', '', '', '']);
      setErrorMessage('');
      setAttempts(0);
      setIsBlocked(false);
      setBlockTime(0);
      setResendCooldown(0);
      
      // Focus first input when modal opens
      if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    }
  }, [isOpen]);

  // Countdown timer for blocked state
  useEffect(() => {
    let interval;
    if (isBlocked && blockTime > 0) {
      interval = setInterval(() => {
        setBlockTime(prev => {
          if (prev <= 1) {
            setIsBlocked(false);
            setErrorMessage('');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isBlocked, blockTime]);

  // Countdown timer for resend cooldown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setInterval(() => {
      setResendCooldown(prev => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [resendCooldown]);

  const handleInputChange = (index, value) => {
    // Only allow single digit
    if (value.length > 1) return;
    
    // Clear error message when user starts typing
    if (errorMessage) {
      setErrorMessage('');
    }
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];
    
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    
    setOtp(newOtp);
    
    // Focus the next empty input or last input
    const nextEmptyIndex = newOtp.findIndex((digit, index) => !digit && index >= pastedData.length);
    const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isBlocked) {
      setErrorMessage(`Please wait ${blockTime} seconds before trying again.`);
      return;
    }
    
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setErrorMessage('Please enter complete OTP');
      return;
    }

    if (!userEmail || !userEmail.trim()) {
      setErrorMessage('Email address is required');
      return;
    }

    setIsVerifying(true);
    setErrorMessage('');

    try {
      // Verify OTP with backend
      const result = await verifyOTP(userEmail.trim(), otpString);

      if (!result.success) {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);

        if (newAttempts >= 3) {
          setIsBlocked(true);
          setBlockTime(30);
          setErrorMessage('Too many failed attempts. Please wait 30 seconds before trying again.');
        } else {
          setErrorMessage(result.message || `Invalid OTP. ${3 - newAttempts} attempts remaining.`);
        }

        // Clear and focus first input
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
        setIsVerifying(false);
        return;
      }

      // Success path
      if (result.data?.user) {
        try {
          sessionStorage.setItem('isSignedIn', '1');
          sessionStorage.setItem('userData', JSON.stringify(result.data.user));
        } catch (err) {
          console.error('Error storing session data:', err);
        }
      }

      onClose();

      // Navigate based on OTP type or explicit redirect
      if (otpType === 'signup') {
        // After signup, always go to pricing
        try {
          if (redirectTo === '/ai-picks') {
            sessionStorage.setItem('tasteOriginPath', '/ai-picks');
          }
        } catch {}
        navigate('/pricing', { replace: true });
      } else if (otpType === 'forgot-password') {
        navigate('/reset-password', { replace: true, state: { email: userEmail, otp: otpString } });
      } else if (redirectTo) {
        navigate(redirectTo, { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      setErrorMessage('An unexpected error occurred. Please try again.');
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (isBlocked) {
      setErrorMessage(`Please wait ${blockTime} seconds before requesting a new OTP.`);
      return;
    }
    if (resendCooldown > 0) {
      setErrorMessage(`Please wait ${resendCooldown} seconds before resending.`);
      return;
    }

    if (!userEmail || !userEmail.trim()) {
      setErrorMessage('Email address is required');
      return;
    }

    setIsResending(true);
    setErrorMessage('');

    try {
      const result = await sendOTP(userEmail.trim(), otpType);

      if (!result.success) {
        setErrorMessage(result.message || 'Failed to send OTP. Please try again.');
        setIsResending(false);
        return;
      }

      // Reset attempts on successful resend
      setAttempts(0);
      setResendCooldown(30); // Start 30s cooldown
      setErrorMessage(''); // Clear any previous errors
      
      // Optionally show success message
      // You can replace this with a toast notification
      console.log('OTP resent successfully');
    } catch (error) {
      console.error('Resend OTP error:', error);
      setErrorMessage('An unexpected error occurred. Please try again.');
      setIsResending(false);
    } finally {
      setIsResending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="otp-verification-page">
      <div className="otp-verification-container">
        {/* Back Button */}
        <button className="otp-verification-back-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Logo */}
        <div className="otp-verification-logo">
          <img src={logoImage} alt="KyaKhao Logo" className="otp-verification-logo-image" />
        </div>

        {/* Title */}
        <h1 className="otp-verification-title">OTP Verification</h1>

        {/* Instruction Text */}
        <p className="otp-verification-instruction">
          Enter the code from the sms we sent to
        </p>

        {/* Email Display */}
        <p className="otp-verification-email">{userEmail}</p>

        {/* Error Message */}
        {errorMessage && (
          <div className="otp-verification-error">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* OTP Input Fields */}
        <form className="otp-verification-form" onSubmit={handleSubmit}>
          <div className="otp-verification-inputs">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                pattern="[0-9]"
                maxLength="1"
                className="otp-verification-input"
                value={digit}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                autoComplete="off"
              />
            ))}
          </div>

          {/* Resend Option */}
          <div className="otp-verification-resend">
            <span className="otp-verification-resend-text">I didn't receive any code.</span>
            <button
              type="button"
              className="otp-verification-resend-btn"
              onClick={handleResend}
              disabled={isResending || resendCooldown > 0}
            >
              {isResending ? 'Sending...' : (resendCooldown > 0 ? `RESEND (${resendCooldown})` : 'RESEND')}
            </button>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="otp-verification-submit-btn"
            disabled={isVerifying || isBlocked}
          >
            {isVerifying ? (
              <>
                <svg className="otp-verification-spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2V6M12 18V22M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M2 12H6M18 12H22M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Verifying...
              </>
            ) : isBlocked ? (
              `Wait ${blockTime}s`
            ) : (
              'Submit'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OTPVerification;
