import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import logoImage from '../assets/logo.png'
import background from '../assets/signup.png'
import './SignIn.css'

function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/'

  // Pre-fill email from location state
  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email)
    }
  }, [location.state])

  const handleGoogleSignIn = async () => {
    setError('')
    setIsSubmitting(true)
    // Simulate Google sign-in
    setTimeout(() => {
      setIsSubmitting(false)
      navigate('/', { replace: true })
    }, 1000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter both email and password')
      return
    }

    setIsSubmitting(true)

    // Simulate successful login without API
    setTimeout(() => {
      setIsSubmitting(false)
      navigate('/', { replace: true })
    }, 1000)
  }

  return (
    <div className="signin-page">
      <div className="signin-container">
        {/* Left Section - Sign In Form */}
        <div className="signin-form-section">
          <div className="signin-form-container">
            <h1 className="signin-title">Sign in</h1>
            
            <p className="signup-prompt">
              Don't have an account? <Link to="/join-now" state={{ from }} className="signup-link">Sign Up</Link>
            </p>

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
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <Link to="/forgot-password" className="forgot-password">Forgot Password?</Link>
              </div>

              {error && (
                <div className="form-error" role="alert" style={{ marginBottom: '1rem', color: '#dc2626' }}>
                  {error}
                </div>
              )}

              <button 
                type="submit" 
                className="signin-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Signing In...' : 'Sign in'}
              </button>
            </form>

            <div className="divider">
              <span className="divider-text">OR</span>
            </div>

            <div className="social-login">
              <button 
                className="social-btn google-btn" 
                onClick={handleGoogleSignIn}
                disabled={isSubmitting}
              >
                Continue with Google
              </button>
              
              <button className="social-btn facebook-btn">
                Continue with Facebook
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
    </div>
  )
}

export default SignIn