# Authentication Service

This service handles all authentication-related API calls for the KyaKhao application.

## Setup

1. Create a `.env` file in the root directory (copy from `.env.example`)
2. Set your backend API URL:
   ```
   REACT_APP_API_BASE_URL=https://api.kyakhao.com/v1
   ```

## API Endpoints

The service expects the following backend endpoints:

### Sign Up
- **POST** `/auth/signup`
- **Body**: `{ fullName, email, password }`
- **Response**: `{ success, message, userId, email, otpSent }`

### Sign In
- **POST** `/auth/signin`
- **Body**: `{ email, password, rememberMe }`
- **Response**: `{ success, message, user, token }`

### Send OTP
- **POST** `/auth/send-otp`
- **Body**: `{ email, type }` (type: 'signup' or 'forgot-password')
- **Response**: `{ success, message, expiresIn }`

### Verify OTP
- **POST** `/auth/verify-otp`
- **Body**: `{ email, otp, type }`
- **Response**: `{ success, message, user, token }`

### Forgot Password
- **POST** `/auth/forgot-password`
- **Body**: `{ email }`
- **Response**: `{ success, message }`

### Reset Password
- **POST** `/auth/reset-password`
- **Body**: `{ email, otp, newPassword }`
- **Response**: `{ success, message }`

## Error Handling

All functions return a consistent response format:
```javascript
{
  success: boolean,
  message: string,
  data?: object,
  error?: string
}
```

## Usage Example

```javascript
import { signUp, sendOTP, verifyOTP } from '../services/authService';

// Sign up
const result = await signUp({ fullName, email, password });
if (result.success) {
  // Handle success
} else {
  // Handle error: result.message
}
```

## Development Mode

If the backend is not available, the service will return error messages. You can:
1. Use a mock backend service
2. Implement a development mode with mock responses
3. Connect to your actual backend API

## Token Management

- Tokens are stored in `sessionStorage` by default
- If `rememberMe` is true, tokens are stored in `localStorage`
- Use `getAuthToken()` to retrieve the current token
- Use `clearAuth()` to clear all auth data

