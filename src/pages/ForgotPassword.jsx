import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logoImage from '../assets/logo.png'
import background from '../assets/signup.png'
import OTPVerification from '../components/OTPVerification/OTPVerification'
import './SignIn.css'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [showOTPVerification, setShowOTPVerification] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address')
      return
    }

    setIsSubmitting(true)

    try {
      // **Frontend simulation instead of API call**
      await new Promise((resolve) => setTimeout(resolve, 1000)) // simulate network delay
      const result = { success: true } // dummy success response

      if (!result.success) {
        setError('Failed to send password reset email. Please try again.')
        setIsSubmitting(false)
        return
      }

      // Show OTP verification modal
      setSuccess(true)
      setShowOTPVerification(true)
      setIsSubmitting(false)
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('An unexpected error occurred. Please try again.')
      setIsSubmitting(false)
    }
  }

  const handleOTPClose = () => {
    setShowOTPVerification(false)
    navigate('/signin', { replace: true })
  }

  return (
    <div className="signin-page">
      <div className="signin-container">
        {/* Left Section - Forgot Password Form */}
        <div className="signin-form-section">
          <div className="signin-form-container">
            <h1 className="signin-title">Forgot Password</h1>
            
            <p className="signup-prompt">
              Remember your password? <Link to="/signin" className="signup-link">Sign In</Link>
            </p>

            {!showOTPVerification && (
              <form className="signin-form" onSubmit={handleSubmit} autoComplete="off" noValidate>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="off"
                    required
                  />
                </div>

                {error && (
                  <div className="form-error" role="alert" style={{ marginBottom: '1rem', color: '#dc2626' }}>
                    {error}
                  </div>
                )}

                {success && (
                  <div style={{ marginBottom: '1rem', padding: '0.75rem', backgroundColor: '#d1fae5', color: '#065f46', borderRadius: '8px', fontSize: '0.875rem' }}>
                    Password reset email sent! Please check your inbox and enter the OTP below.
                  </div>
                )}

                <button 
                  type="submit" 
                  className="signin-btn"
                  disabled={isSubmitting || success}
                >
                  {isSubmitting ? 'Sending...' : success ? 'Email Sent' : 'Send Reset Link'}
                </button>
              </form>
            )}

            <div className="divider">
              <span className="divider-text">OR</span>
            </div>

            <div className="social-login">
              <button className="social-btn google-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>Continue with Google</span>
              </button>
              
              <button className="social-btn facebook-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Continue with Facebook</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Section - Food Image */}
        <div className="signin-image-section">
          <img src={background} alt="" />
          <div className="brand-logo">
            <img src={logoImage} alt="KyaKhao" className="brand-logo-image" />
          </div>
        </div>
      </div>

      {/* OTP Verification Modal */}
      <OTPVerification
        isOpen={showOTPVerification}
        onClose={handleOTPClose}
        userEmail={email}
        otpType="forgot-password"
      />
    </div>
  )
}

export default ForgotPassword