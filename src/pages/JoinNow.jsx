import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import logoImage from '../assets/logo.png'
import OTPVerification from '../components/OTPVerification/OTPVerification'
import background from '../assets/signup.png'

import './JoinNow.css'

function JoinNow() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [nameError, setNameError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [showOTPVerification, setShowOTPVerification] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const from = location.state?.from || '/'

  // FRONTEND-FRIENDLY GOOGLE SIGN-IN SIMULATION
  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true)
    setSubmitError('')
    // Simulate Google sign-in delay
    setTimeout(() => {
      setIsGoogleLoading(false)
      setShowOTPVerification(true) // Show OTP modal after "sign-in"
    }, 1000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')

    // Validate full name contains only letters and spaces
    const nameIsValid = /^[A-Za-z\s]+$/.test(fullName) && fullName.trim().length > 0
    if (!nameIsValid) {
      setNameError('Full Name must contain only letters and spaces')
      return
    }
    setNameError('')

    // Password match validation
    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match')
      return
    }
    setPasswordError('')

    // Check password length
    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters long')
      return
    }

    if (!agreeToTerms) {
      setSubmitError('Please agree to the Terms of Service and Privacy Policy')
      return
    }

    setIsSubmitting(true)

    // Simulate frontend sign-up delay
    setTimeout(() => {
      setIsSubmitting(false)
      sessionStorage.setItem('pendingLoginPassword', password)
      setShowOTPVerification(true)
    }, 1000)
  }

  const handleOTPClose = () => {
    setShowOTPVerification(false)
  }

  return (
    <div className="join-now-page">
      <div className="join-now-logo">
        <img src={logoImage} alt="KyaKhao" className="join-now-logo-image" />
      </div>
      <div className="join-now-container">
        <div className="join-now-form-section">
          <div className="join-now-form-container">
            <h1 className="join-now-title">Join Now</h1>

            <p className="signin-prompt">
              Already have an account? <Link to="/signin" state={{ from }} className="signin-link">Sign In</Link>
            </p>

            <form className="join-now-form" onSubmit={handleSubmit} autoComplete="off" noValidate>
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  className="form-input"
                  value={fullName}
                  onChange={(e) => {
                    const sanitized = e.target.value.replace(/[^A-Za-z\s]/g, '')
                    setFullName(sanitized)
                    if (sanitized && !/^[A-Za-z\s]+$/.test(sanitized)) {
                      setNameError('Full Name must contain only letters and spaces')
                    } else {
                      setNameError('')
                    }
                  }}
                  inputMode="text"
                  pattern="[A-Za-z\s]+"
                  autoComplete="off"
                  required
                />
                {nameError && <div className="form-error" role="alert">{nameError}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">E-mail</label>
                <input
                  type="email"
                  id="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="off"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">Password</label>
                <div className="password-input-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    className="form-input password-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                    required
                  />
                  <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                <div className="password-input-container">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    className="form-input password-input"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    required
                  />
                  <button type="button" className="password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {passwordError && <div className="form-error" role="alert">{passwordError}</div>}
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    id="agreeToTerms"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    required
                  />
                  <span className="checkbox-label-text">I agree to the Terms of Service and Privacy Policy</span>
                </label>
              </div>

              {submitError && <div className="form-error" role="alert" style={{ marginBottom: '1rem' }}>{submitError}</div>}

              <button type="submit" className="join-now-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Signing Up...' : 'Sign Up'}
              </button>
            </form>

            <div className="divider">
              <span className="divider-text">OR</span>
            </div>

            <div className="social-login">
              <button className="social-btn google-btn" onClick={handleGoogleSignIn} disabled={isGoogleLoading}>
                <span>{isGoogleLoading ? 'Signing in...' : 'Continue with Google'}</span>
              </button>

              <button className="social-btn facebook-btn">
                <span>Continue with Facebook</span>
              </button>
            </div>
          </div>
        </div>

        <div className="join-now-image-section">
          <img src={background} alt="" />
        </div>
      </div>

      <OTPVerification
        isOpen={showOTPVerification}
        onClose={handleOTPClose}
        userEmail={email}
        redirectTo={from}
      />
    </div>
  )
}

export default JoinNow