import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './OTPVerification.css';
import logoImage from '../../assets/logo.png';

const OTPVerification = ({ isOpen, onClose, userEmail = "john.jerry@gmail.com", redirectTo = '/' }) => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockTime, setBlockTime] = useState(0);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (isOpen) {
      setOtp(['', '', '', '', '', '']);
      setErrorMessage('');
      setAttempts(0);
      setIsBlocked(false);
      setBlockTime(0);
      setResendCooldown(0);

      if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    }
  }, [isOpen]);

  // Block countdown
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

  // Resend countdown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setInterval(() => {
      setResendCooldown(prev => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [resendCooldown]);

  const handleInputChange = (index, value) => {
    if (value.length > 1) return;
    if (errorMessage) setErrorMessage('');

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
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
    const nextEmptyIndex = newOtp.findIndex((digit, index) => !digit && index >= pastedData.length);
    const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = (e) => {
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

    setIsVerifying(true);
    setErrorMessage('');

    // Dummy verification logic
    setTimeout(() => {
      if (otpString === '123456') { // Mock success OTP
        onClose();
        navigate(redirectTo, { replace: true });
      } else {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);

        if (newAttempts >= 3) {
          setIsBlocked(true);
          setBlockTime(30);
          setErrorMessage('Too many failed attempts. Please wait 30 seconds before trying again.');
        } else {
          setErrorMessage(`Invalid OTP. ${3 - newAttempts} attempts remaining.`);
        }

        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
      setIsVerifying(false);
    }, 1000);
  };

  const handleResend = () => {
    setIsResending(true);
    setErrorMessage('OTP sent automatically (mock). Check your email.');
    setResendCooldown(10);
    setTimeout(() => setIsResending(false), 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="otp-verification-page">
      <div className="otp-verification-container">
        <button className="otp-verification-back-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="otp-verification-logo">
          <img src={logoImage} alt="Logo" className="otp-verification-logo-image" />
        </div>

        <h1 className="otp-verification-title">OTP Verification</h1>
        <p className="otp-verification-instruction">Enter the code sent to</p>
        <p className="otp-verification-email">{userEmail}</p>

        {errorMessage && (
          <div className="otp-verification-error">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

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

          <button 
            type="submit" 
            className="otp-verification-submit-btn"
            disabled={isVerifying || isBlocked}
          >
            {isVerifying ? 'Verifying...' : isBlocked ? `Wait ${blockTime}s` : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OTPVerification;