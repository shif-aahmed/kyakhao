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
const getApiBaseUrl = () => {
  const envUrl = 
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
    (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_BASE_URL) ||
    (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.API_BASE_URL);
  
  // Validate that the URL starts with http:// or https://
  if (envUrl && (envUrl.startsWith('http://') || envUrl.startsWith('https://'))) {
    return envUrl;
  }
  
  return 'https://kyakhao-api.vertexaitec.com';
};

const API_BASE_URL = getApiBaseUrl();

// Helper function to get or generate device ID
const getDeviceId = () => {
  let deviceId = sessionStorage.getItem('deviceId') || localStorage.getItem('deviceId');
  if (!deviceId) {
    // Generate a unique device ID
    deviceId = 'web_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    sessionStorage.setItem('deviceId', deviceId);
  }
  return deviceId;
};

// Helper function to get device type
const getDeviceType = () => {
  return 'web';
};

// Helper function to get app version
const getAppVersion = () => {
  // Try to get from environment or use default
  const envVersion = 
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_APP_VERSION) ||
    (typeof process !== 'undefined' && process.env && process.env.REACT_APP_VERSION) ||
    (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.APP_VERSION);
  
  return envVersion || '1.0.0';
};

// Helper function to get common headers
const getCommonHeaders = () => {
  return {
    'Content-Type': 'application/json',
    'X-Device-Id': getDeviceId(),
    'X-Device-Type': getDeviceType(),
    'X-App-Version': getAppVersion(),
  };
};

/**
 * Sign Up - Register a new user
 * @param {Object} userData - { fullName, email, password, password_confirm }
 * @returns {Promise<Object>} - { success, message, data }
 */
export const signUp = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/register`, {
      method: 'POST',
      headers: getCommonHeaders(),
      body: JSON.stringify({
        name: userData.fullName,
        email: userData.email,
        password: userData.password,
        password_confirm: userData.password_confirm || userData.password,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (response.status === 201) {
      return {
        success: true,
        message: data.message || 'Sign up successful!',
        data: {
          email: userData.email,
          otpSent: true,
        },
      };
    }

    if (response.status === 422 && Array.isArray(data?.detail)) {
      const validationErrors = data.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');

      return {
        success: false,
        message: errorMessages || data.message || 'Validation error while signing up.',
        error: 'Validation error',
        validationErrors,
      };
    }

    return {
      success: false,
      message: data.message || 'Sign up failed. Please try again.',
      error: data.error || 'Unknown error',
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
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
      method: 'POST',
      headers: getCommonHeaders(),
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
        remember_me: credentials.rememberMe || false,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    // Log the actual response structure for debugging
    console.log('Login API Response:', data);

    if (response.status === 200) {
      // Handle different backend response structures
      // Structure 1: { data: { tokens: { access_token, refresh_token }, user: {...} } }
      // Structure 2: { tokens: { access_token, refresh_token }, user: {...} }
      // Structure 3: { access_token, refresh_token, user: {...} }
      // Structure 4: { access_token, refresh_token, ...user fields directly }
      
      let accessToken = null;
      let refreshToken = null;
      let userData = null;

      // Try to extract tokens from different structures
      if (data.data && data.data.tokens) {
        // Structure 1: nested in data.data.tokens
        const tokens = data.data.tokens;
        accessToken = tokens.access_token || tokens.accessToken || tokens.token;
        refreshToken = tokens.refresh_token || tokens.refreshToken;
        // If still no token, try to get first string value from tokens object
        if (!accessToken && typeof tokens === 'object') {
          const tokenValues = Object.values(tokens).filter(v => typeof v === 'string' && v.length > 0);
          if (tokenValues.length > 0) {
            accessToken = tokenValues[0];
            if (tokenValues.length > 1) {
              refreshToken = tokenValues[1];
            }
          }
        }
      } else if (data.data && (data.data.access_token || data.data.accessToken)) {
        // Structure 1 variant: tokens directly in data.data
        accessToken = data.data.access_token || data.data.accessToken || data.data.token;
        refreshToken = data.data.refresh_token || data.data.refreshToken;
      } else if (data.tokens) {
        // Structure 2: tokens object at root
        const tokens = data.tokens;
        accessToken = tokens.access_token || tokens.accessToken || tokens.token;
        refreshToken = tokens.refresh_token || tokens.refreshToken;
        // If still no token, try to get first string value from tokens object
        if (!accessToken && typeof tokens === 'object') {
          const tokenValues = Object.values(tokens).filter(v => typeof v === 'string' && v.length > 0);
          if (tokenValues.length > 0) {
            accessToken = tokenValues[0];
            if (tokenValues.length > 1) {
              refreshToken = tokenValues[1];
            }
          }
        }
      } else if (data.access_token || data.accessToken) {
        // Structure 3 or 4: tokens at root level
        accessToken = data.access_token || data.accessToken || data.token;
        refreshToken = data.refresh_token || data.refreshToken;
      }

      // Try to extract user data from different structures
      if (data.data && data.data.user) {
        // Structure 1: nested in data.data.user
        userData = data.data.user;
      } else if (data.user) {
        // Structure 2 or 3: user object at root
        userData = data.user;
      } else if (data.id || data.email || data.name) {
        // Structure 4: user fields at root level
        userData = {
          id: data.id,
          email: data.email,
          name: data.name || data.fullName || data.full_name,
          ...data
        };
      }

      // If we have at least an access token, consider login successful
      if (accessToken && typeof accessToken === 'string' && accessToken.trim().length > 0) {
        // Store auth tokens
        if (credentials.rememberMe) {
          localStorage.setItem('authToken', accessToken.trim());
          if (refreshToken && typeof refreshToken === 'string' && refreshToken.trim().length > 0) {
            localStorage.setItem('refreshToken', refreshToken.trim());
          }
        } else {
          sessionStorage.setItem('authToken', accessToken.trim());
          if (refreshToken && typeof refreshToken === 'string' && refreshToken.trim().length > 0) {
            sessionStorage.setItem('refreshToken', refreshToken.trim());
          }
        }

        // Store user data if available
        if (userData) {
          sessionStorage.setItem('userData', JSON.stringify(userData));
          sessionStorage.setItem('isSignedIn', '1');
          // Store user ID for personalization API
          if (userData.id) {
            sessionStorage.setItem('userId', userData.id);
          }
        } else {
          // Even without user data, mark as signed in if we have a token
          sessionStorage.setItem('isSignedIn', '1');
        }

        // Dispatch event to trigger re-render
        window.dispatchEvent(new Event('auth-change'));

        return {
          success: true,
          message: data.message || 'Sign in successful!',
          data: {
            user: userData,
            token: accessToken,
            refreshToken: refreshToken,
          },
        };
      }
    }

    if (response.status === 422 && Array.isArray(data?.detail)) {
      const validationErrors = data.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');

      return {
        success: false,
        message: errorMessages || data.message || 'Validation error while signing in.',
        error: 'Validation error',
        validationErrors,
      };
    }

    return {
      success: false,
      message: data.message || 'Invalid email or password.',
      error: data.error || 'Authentication failed',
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
      headers: getCommonHeaders(),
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
    // Mock response when backend is not available
    console.log('Backend not available, using mock response for OTP');
    // Store mock OTP in sessionStorage for verification (6 digits to match input)
    sessionStorage.setItem('mockOTP', '123456');
    return {
      success: true,
      message: 'OTP sent successfully! (Development mode - use 123456)',
      data: {
        otpSent: true,
        expiresIn: 300,
      },
    };
  }
};

/**
 * Verify OTP - Verify email address using OTP code
 * @param {string} email - User email
 * @param {string} otpCode - OTP code entered by user
 * @returns {Promise<Object>} - { success, message }
 */
export const verifyOTP = async (email, otpCode) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        otp_code: otpCode,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (response.status === 200) {
      return {
        success: true,
        message: data.message || 'OTP verified successfully!',
        data: {
          verified: true,
        },
      };
    }

    if (response.status === 422 && Array.isArray(data?.detail)) {
      const validationErrors = data.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');

      return {
        success: false,
        message: errorMessages || data.message || 'Validation error while verifying OTP.',
        error: 'Validation error',
        validationErrors,
      };
    }

    return {
      success: false,
      message: data.message || 'Invalid OTP. Please try again.',
      error: data.error || 'OTP verification failed',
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
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/password/reset`, {
      method: 'POST',
      headers: getCommonHeaders(),
      body: JSON.stringify({ email }),
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (response.status === 200) {
      return {
        success: true,
        message: data.message || 'Password reset email sent successfully!',
        data: {
          emailSent: true,
        },
      };
    }

    if (response.status === 422 && Array.isArray(data?.detail)) {
      const validationErrors = data.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');

      return {
        success: false,
        message: errorMessages || data.message || 'Validation error while requesting password reset.',
        error: 'Validation error',
        validationErrors,
      };
    }

    return {
      success: false,
      message: data.message || 'Failed to send password reset email.',
      error: data.error || 'Password reset failed',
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
 * Reset Password - Confirm password reset with OTP
 * @param {Object} resetData - { email, otp_code, new_password, new_password_confirm, logout_all_devices }
 * @returns {Promise<Object>} - { success, message }
 */
export const resetPassword = async (resetData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/password/reset/confirm`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: resetData.email,
        otp_code: resetData.otp_code || resetData.otp,
        new_password: resetData.new_password || resetData.newPassword,
        new_password_confirm: resetData.new_password_confirm || resetData.newPasswordConfirm || resetData.new_password || resetData.newPassword,
        logout_all_devices: resetData.logout_all_devices !== undefined ? resetData.logout_all_devices : true,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (response.status === 200) {
      return {
        success: true,
        message: data.message || 'Password reset successfully!',
      };
    }

    if (response.status === 422 && Array.isArray(data?.detail)) {
      const validationErrors = data.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');

      return {
        success: false,
        message: errorMessages || data.message || 'Validation error while resetting password.',
        error: 'Validation error',
        validationErrors,
      };
    }

    return {
      success: false,
      message: data.message || 'Failed to reset password.',
      error: data.error || 'Password reset failed',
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
 * Refresh Access Token - Refresh access token using refresh token
 * @param {string} refreshToken - Refresh token
 * @returns {Promise<Object>} - { success, message, data }
 */
export const refreshAccessToken = async (refreshToken) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: getCommonHeaders(),
      body: JSON.stringify({
        refresh_token: refreshToken,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (response.status === 200 && data.access_token) {
      // Store new tokens
      const accessToken = data.access_token;
      const newRefreshToken = data.refresh_token;

      // Determine storage location based on where refresh token was stored
      const storedInLocal = localStorage.getItem('refreshToken');
      if (storedInLocal) {
        localStorage.setItem('authToken', accessToken);
        if (newRefreshToken) {
          localStorage.setItem('refreshToken', newRefreshToken);
        }
      } else {
        sessionStorage.setItem('authToken', accessToken);
        if (newRefreshToken) {
          sessionStorage.setItem('refreshToken', newRefreshToken);
        }
      }

      return {
        success: true,
        message: 'Token refreshed successfully',
        data: {
          access_token: accessToken,
          refresh_token: newRefreshToken,
          token_type: data.token_type,
          expires_in: data.expires_in,
          refresh_expires_in: data.refresh_expires_in,
        },
      };
    }

    if (response.status === 422 && Array.isArray(data?.detail)) {
      const validationErrors = data.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');

      return {
        success: false,
        message: errorMessages || data.message || 'Validation error while refreshing token.',
        error: 'Validation error',
        validationErrors,
      };
    }

    return {
      success: false,
      message: data.message || 'Failed to refresh token.',
      error: data.error || 'Token refresh failed',
    };
  } catch (error) {
    console.error('Refresh token error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Logout - Logout user and revoke authentication tokens
 * @param {Object} options - { refresh_token, logout_all_devices }
 * @returns {Promise<Object>} - { success, message, data }
 */
export const logout = async (options = {}) => {
  try {
    // Get refresh token from storage
    const refreshToken = options.refresh_token || 
      sessionStorage.getItem('refreshToken') || 
      localStorage.getItem('refreshToken');

    if (!refreshToken) {
      // If no refresh token, just clear local auth data
      clearAuth();
      return {
        success: true,
        message: 'Logged out successfully',
        data: {
          logged_out_devices: 0,
        },
      };
    }

    const response = await fetch(`${API_BASE_URL}/api/v1/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        refresh_token: refreshToken,
        logout_all_devices: options.logout_all_devices || false,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    // Clear auth data regardless of response status
    clearAuth();

    if (response.status === 200) {
      return {
        success: true,
        message: data.message || 'Logged out successfully',
        data: {
          logged_out_devices: data.logged_out_devices || 0,
        },
      };
    }

    if (response.status === 422 && Array.isArray(data?.detail)) {
      const validationErrors = data.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');

      return {
        success: false,
        message: errorMessages || data.message || 'Validation error while logging out.',
        error: 'Validation error',
        validationErrors,
      };
    }

    // Even if API call fails, we've cleared local data, so consider it successful
    return {
      success: true,
      message: data.message || 'Logged out successfully',
      data: {
        logged_out_devices: 0,
      },
    };
  } catch (error) {
    console.error('Logout error:', error);
    // Clear auth data even if network error
    clearAuth();
    return {
      success: true,
      message: 'Logged out successfully',
      data: {
        logged_out_devices: 0,
      },
    };
  }
};

/**
 * Google OAuth Auth - Google OAuth authentication
 * @param {string} accessToken - Google access token
 * @returns {Promise<Object>} - { success, message, data }
 */
export const googleOAuth = async (accessToken) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/social/google`, {
      method: 'POST',
      headers: getCommonHeaders(),
      body: JSON.stringify({
        access_token: accessToken,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (response.status === 200 && data.user && data.tokens) {
      // Store auth tokens
      const accessTokenValue = data.tokens.access_token;
      const refreshToken = data.tokens.refresh_token;

      if (accessTokenValue) {
        sessionStorage.setItem('authToken', accessTokenValue);
        if (refreshToken) {
          sessionStorage.setItem('refreshToken', refreshToken);
        }
      }

      // Store user data
      if (data.user) {
        sessionStorage.setItem('userData', JSON.stringify(data.user));
        sessionStorage.setItem('isSignedIn', '1');
        // Store user ID for personalization API
        if (data.user.id) {
          sessionStorage.setItem('userId', data.user.id);
        }
        // Dispatch event to trigger re-render
        window.dispatchEvent(new Event('auth-change'));
      }

      return {
        success: true,
        message: data.is_new_user ? 'Account created successfully!' : 'Sign in successful!',
        data: {
          user: data.user,
          tokens: data.tokens,
          is_new_user: data.is_new_user || false,
        },
      };
    }

    if (response.status === 422 && Array.isArray(data?.detail)) {
      const validationErrors = data.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');

      return {
        success: false,
        message: errorMessages || data.message || 'Validation error while authenticating with Google.',
        error: 'Validation error',
        validationErrors,
      };
    }

    return {
      success: false,
      message: data.message || 'Google authentication failed.',
      error: data.error || 'Authentication failed',
    };
  } catch (error) {
    console.error('Google OAuth error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Get Token Info - Get information about current authentication token
 * @returns {Promise<Object>} - { success, message, data }
 */
export const getTokenInfo = async () => {
  try {
    const token = getAuthToken();
    if (!token) {
      return {
        success: false,
        message: 'No authentication token found',
        error: 'Not authenticated',
      };
    }

    const response = await fetch(`${API_BASE_URL}/api/v1/auth/token-info`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (response.status === 200) {
      return {
        success: true,
        message: 'Token info retrieved successfully',
        data: data,
      };
    }

    if (response.status === 401) {
      return {
        success: false,
        message: 'Authentication failed. Please sign in again.',
        error: 'Unauthorized',
      };
    }

    return {
      success: false,
      message: data.message || 'Failed to retrieve token info.',
      error: data.error || 'Unknown error',
    };
  } catch (error) {
    console.error('Get token info error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Get Current User Info - Get user profile data from JWT token
 * @returns {Promise<Object>} - { success, message, data }
 */
export const getCurrentUser = async () => {
  try {
    const token = getAuthToken();
    if (!token) {
      return {
        success: false,
        message: 'No authentication token found',
        error: 'Not authenticated',
      };
    }

    const headers = getCommonHeaders();
    headers['Authorization'] = `Bearer ${token}`;
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/me`, {
      method: 'GET',
      headers: headers,
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (response.status === 200) {
      // Update stored user data if available
      if (data) {
        sessionStorage.setItem('userData', JSON.stringify(data));
        if (data.id) {
          sessionStorage.setItem('userId', data.id);
        }
      }

      return {
        success: true,
        message: 'User info retrieved successfully',
        data: data,
      };
    }

    if (response.status === 401) {
      return {
        success: false,
        message: 'Authentication failed. Please sign in again.',
        error: 'Unauthorized',
      };
    }

    return {
      success: false,
      message: data.message || 'Failed to retrieve user info.',
      error: data.error || 'Unknown error',
    };
  } catch (error) {
    console.error('Get current user error:', error);
    return {
      success: false,
      message: 'Network error. Please check your connection and try again.',
      error: error.message,
    };
  }
};

/**
 * Change Password - Change user password with current password verification
 * @param {Object} passwordData - { current_password, new_password, new_password_confirm }
 * @returns {Promise<Object>} - { success, message }
 */
export const changePassword = async (passwordData) => {
  try {
    const token = getAuthToken();
    if (!token) {
      return {
        success: false,
        message: 'No authentication token found',
        error: 'Not authenticated',
      };
    }

    const headers = getCommonHeaders();
    headers['Authorization'] = `Bearer ${token}`;
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/change-password`, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({
        current_password: passwordData.current_password,
        new_password: passwordData.new_password,
        new_password_confirm: passwordData.new_password_confirm || passwordData.new_password,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    let data = null;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (response.status === 200) {
      return {
        success: true,
        message: data.message || 'Password changed successfully!',
      };
    }

    if (response.status === 422 && Array.isArray(data?.detail)) {
      const validationErrors = data.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');

      return {
        success: false,
        message: errorMessages || data.message || 'Validation error while changing password.',
        error: 'Validation error',
        validationErrors,
      };
    }

    if (response.status === 401) {
      return {
        success: false,
        message: 'Authentication failed. Please sign in again.',
        error: 'Unauthorized',
      };
    }

    return {
      success: false,
      message: data.message || 'Failed to change password.',
      error: data.error || 'Unknown error',
    };
  } catch (error) {
    console.error('Change password error:', error);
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
 * Get Refresh Token - Retrieve stored refresh token
 * @returns {string|null} - Refresh token or null
 */
export const getRefreshToken = () => {
  return sessionStorage.getItem('refreshToken') || localStorage.getItem('refreshToken') || null;
};

/**
 * Clear Auth - Clear all auth data
 */
export const clearAuth = () => {
  sessionStorage.removeItem('authToken');
  localStorage.removeItem('authToken');
  sessionStorage.removeItem('refreshToken');
  localStorage.removeItem('refreshToken');
  sessionStorage.removeItem('userData');
  sessionStorage.removeItem('isSignedIn');
  sessionStorage.removeItem('userId');
};

