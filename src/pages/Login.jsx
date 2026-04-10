import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logoImage from '../assets/logo.png'
import background from '../assets/signup.png'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter both email and password')
      return
    }

    setIsSubmitting(true)

    // Mock login logic
    setTimeout(() => {
      setIsSubmitting(false)

      // For demo: any email with password '123456' succeeds
      if (password === '123456') {
        // Save login flags (mock)
        sessionStorage.setItem('isLoggedIn', '1')
        localStorage.setItem('isLoggedIn', rememberMe ? '1' : '0')

        navigate('/', { replace: true }) // redirect to home
      } else {
        setError('Invalid email or password. Use password "123456" for demo.')
      }
    }, 1200)
  }

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Section - Login Form */}
        <div className="login-form-section">
          <div className="login-form-container">
            <h1 className="login-title">Login</h1>
            
            <p className="signup-prompt">
              Don't have an account? <Link to="/join-now" className="signup-link">Sign Up</Link>
            </p>

            <form className="login-form" onSubmit={handleSubmit} autoComplete="off" noValidate>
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
                className="login-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Logging In...' : 'Login'}
              </button>
            </form>

            <div className="divider">
              <span className="divider-text">OR</span>
            </div>

            <div className="social-login">
              <button className="social-btn google-btn">Continue with Google</button>
              <button className="social-btn facebook-btn">Continue with Facebook</button>
            </div>
          </div>
        </div>

        {/* Right Section - Background Image & Logo */}
        <div className="login-image-section">
          <img src={background} alt="" />
          <div className="brand-logo">
            <img src={logoImage} alt="Logo" className="brand-logo-image" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login