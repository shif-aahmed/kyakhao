/**
 * Authentication Service
 * Handles all authentication-related API calls
 * 
 * TODO: Replace API_BASE_URL with your actual backend URL
 * Example: const API_BASE_URL = 'https://api.kyakhao.com/v1';
 */

// Determine API base URL in a way that works in Vite and CRA
// - Vite: import.meta.env.VITE_API_BASE_URL
// - CRA: process.env.REACT_APP_API_BASE_URL (guarded)
// - Fallbacks: window.__ENV__?.API_BASE_URL or hardcoded default
const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_BASE_URL) ||
  (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.API_BASE_URL) ||
  'https://api.kyakhao.com/v1';

/**
 * Sign Up - Register a new user
 * @param {Object} userData - { fullName, email, password }
 * @returns {Promise<Object>} - { success, message, data }
 */
export const signUp = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: userData.fullName,
        email: userData.email,
        password: userData.password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || 'Sign up failed. Please try again.',
        error: data.error || 'Unknown error',
      };
    }

    return {
      success: true,
      message: data.message || 'Sign up successful!',
      data: {
        userId: data.userId,
        email: data.email,
        otpSent: data.otpSent || false,
      },
    };
  } catch (error) {
    console.error('Sign up error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Sign In - Authenticate existing user
 * @param {Object} credentials - { email, password, rememberMe }
 * @returns {Promise<Object>} - { success, message, data }
 */
export const signIn = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/signin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
        rememberMe: credentials.rememberMe || false,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || 'Invalid email or password.',
        error: data.error || 'Authentication failed',
      };
    }

    // Store auth token if provided
    if (data.token) {
      if (credentials.rememberMe) {
        localStorage.setItem('authToken', data.token);
      } else {
        sessionStorage.setItem('authToken', data.token);
      }
    }

    // Store user data
    if (data.user) {
      sessionStorage.setItem('userData', JSON.stringify(data.user));
    }

    return {
      success: true,
      message: data.message || 'Sign in successful!',
      data: {
        user: data.user,
        token: data.token,
      },
    };
  } catch (error) {
    console.error('Sign in error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Send OTP - Request OTP for email verification
 * @param {string} email - User email
 * @param {string} type - 'signup' or 'forgot-password'
 * @returns {Promise<Object>} - { success, message }
 */
export const sendOTP = async (email, type = 'signup') => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/send-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        type,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || 'Failed to send OTP. Please try again.',
        error: data.error || 'OTP send failed',
      };
    }

    return {
      success: true,
      message: data.message || 'OTP sent successfully!',
      data: {
        otpSent: true,
        expiresIn: data.expiresIn || 300, // 5 minutes default
      },
    };
  } catch (error) {
    console.error('Send OTP error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Verify OTP - Verify OTP code
 * @param {string} email - User email
 * @param {string} otp - OTP code entered by user
 * @param {string} type - 'signup' or 'forgot-password'
 * @returns {Promise<Object>} - { success, message, data }
 */
export const verifyOTP = async (email, otp, type = 'signup') => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        otp,
        type,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || 'Invalid OTP. Please try again.',
        error: data.error || 'OTP verification failed',
      };
    }

    // Store auth token if provided (for signup verification)
    if (data.token) {
      sessionStorage.setItem('authToken', data.token);
    }

    // Store user data if provided
    if (data.user) {
      sessionStorage.setItem('userData', JSON.stringify(data.user));
      sessionStorage.setItem('isSignedIn', '1');
    }

    return {
      success: true,
      message: data.message || 'OTP verified successfully!',
      data: {
        verified: true,
        user: data.user,
        token: data.token,
      },
    };
  } catch (error) {
    console.error('Verify OTP error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Forgot Password - Request password reset
 * @param {string} email - User email
 * @returns {Promise<Object>} - { success, message }
 */
export const forgotPassword = async (email) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || 'Failed to send password reset email.',
        error: data.error || 'Password reset failed',
      };
    }

    return {
      success: true,
      message: data.message || 'Password reset email sent successfully!',
      data: {
        emailSent: true,
      },
    };
  } catch (error) {
    console.error('Forgot password error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Reset Password - Reset password with OTP
 * @param {Object} resetData - { email, otp, newPassword }
 * @returns {Promise<Object>} - { success, message }
 */
export const resetPassword = async (resetData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: resetData.email,
        otp: resetData.otp,
        newPassword: resetData.newPassword,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || 'Failed to reset password.',
        error: data.error || 'Password reset failed',
      };
    }

    return {
      success: true,
      message: data.message || 'Password reset successfully!',
    };
  } catch (error) {
    console.error('Reset password error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Get Auth Token - Retrieve stored auth token
 * @returns {string|null} - Auth token or null
 */
export const getAuthToken = () => {
  return sessionStorage.getItem('authToken') || localStorage.getItem('authToken') || null;
};

/**
 * Clear Auth - Clear all auth data
 */
export const clearAuth = () => {
  sessionStorage.removeItem('authToken');
  localStorage.removeItem('authToken');
  sessionStorage.removeItem('userData');
  sessionStorage.removeItem('isSignedIn');
};

