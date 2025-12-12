// Determine API base URL in a way that works in Vite and CRA
const getApiBaseUrl = () => {
  const envUrl =
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
    (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_BASE_URL) ||
    (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.API_BASE_URL);

  // Use explicit URLs when provided
  if (envUrl && (envUrl.startsWith('http://') || envUrl.startsWith('https://'))) {
    return envUrl;
  }

  // During local development, route through Vite's proxy to avoid CORS
  const isDev =
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.DEV;

  if (isDev) {
    return '';
  }

  return 'https://kyakhao-api.vertexaitec.com';
};

const normalizeBaseUrl = (url) => {
  if (!url) {
    return '';
  }

  const trimmed = url.replace(/\/$/, '');
  if (trimmed === '/api') {
    return '';
  }

  return trimmed;
};

const API_BASE_URL = normalizeBaseUrl(getApiBaseUrl());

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

// Helper function to get auth token
const getAuthToken = () => {
  return sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
};

// Helper function to get refresh token
const getRefreshToken = () => {
  return sessionStorage.getItem('refreshToken') || localStorage.getItem('refreshToken');
};

// Helper function to get headers
const getHeaders = (includeAuth = true) => {
  const headers = {
    'Content-Type': 'application/json',
    'X-Device-Id': getDeviceId(),
    'X-Device-Type': getDeviceType(),
    'X-App-Version': getAppVersion(),
  };
  
  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

// Helper function to refresh access token
const refreshToken = async () => {
  const refreshTokenValue = getRefreshToken();
  if (!refreshTokenValue) {
    return null;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify({
        refresh_token: refreshTokenValue,
      }),
    });

    if (response.status === 200) {
      const data = await response.json();
      const accessToken = data.access_token || data.accessToken || data.token;
      const newRefreshToken = data.refresh_token || data.refreshToken;

      // Store new tokens in the same location as before
      const storedInLocal = localStorage.getItem('refreshToken');
      if (storedInLocal) {
        if (accessToken) {
          localStorage.setItem('authToken', accessToken);
        }
        if (newRefreshToken) {
          localStorage.setItem('refreshToken', newRefreshToken);
        }
      } else {
        if (accessToken) {
          sessionStorage.setItem('authToken', accessToken);
        }
        if (newRefreshToken) {
          sessionStorage.setItem('refreshToken', newRefreshToken);
        }
      }

      return accessToken;
    } else {
      // Handle non-200 responses
      const errorData = await response.json().catch(() => ({}));
      console.error('Token refresh failed:', response.status, errorData);
    }
  } catch (error) {
    console.error('Token refresh error:', error);
  }

  return null;
};

// Helper function to handle response with automatic token refresh
const handleResponse = async (response, originalRequest = null, isRetry = false) => {
  // If 401 Unauthorized, try to refresh token and retry (only once)
  if (response.status === 401 && originalRequest && !isRetry) {
    const newToken = await refreshToken();
    
    if (newToken) {
      // Retry the original request with new token
      const retryHeaders = {
        ...originalRequest.headers,
        'Authorization': `Bearer ${newToken}`,
        'X-Device-Id': getDeviceId(),
        'X-Device-Type': getDeviceType(),
        'X-App-Version': getAppVersion(),
      };
      
      const retryResponse = await fetch(originalRequest.url, {
        ...originalRequest,
        headers: retryHeaders,
      });
      
      // Pass isRetry=true to prevent infinite loops
      return handleResponse(retryResponse, null, true);
    } else {
      // Refresh failed, clear auth data
      sessionStorage.removeItem('authToken');
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('refreshToken');
      localStorage.removeItem('refreshToken');
      sessionStorage.removeItem('userData');
      sessionStorage.removeItem('isSignedIn');
      sessionStorage.removeItem('userId');
      
      // Don't throw error here, let it fall through to handle the 401 normally
      // This prevents "Invalid token" errors when refresh fails
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    
    // Handle 422 validation errors with detailed messages
    if (response.status === 422 && Array.isArray(errorData.detail)) {
      const validationErrors = errorData.detail || [];
      const errorMessages = validationErrors
        .map((err) => {
          const field = err.loc && err.loc.length > 1 ? err.loc[err.loc.length - 1] : 'field';
          return `${field}: ${err.msg}`;
        })
        .join(', ');
      
      throw new Error(errorMessages || errorData.message || 'Request validation failed');
    }
    
    const errorMessage = errorData.detail || errorData.message || `Request failed: ${response.statusText}`;
    throw new Error(errorMessage);
  }
  
  const data = await response.json();
  
  // Handle different response formats
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch (e) {
      return data;
    }
  }
  
  return data;
};

// Wrapper function for fetch with automatic token refresh
const fetchWithAuth = async (url, options = {}) => {
  const headers = getHeaders(options.includeAuth !== false);
  const requestOptions = {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
  };

  const response = await fetch(url, requestOptions);
  
  // Store original request for retry
  const originalRequest = {
    url,
    ...requestOptions,
  };

  return handleResponse(response, originalRequest);
};

// ==================== FAQs ====================
export const getFAQs = async (skip = 0, limit = 100, category = null) => {
  const params = new URLSearchParams();
  params.append('skip', skip.toString());
  params.append('limit', limit.toString());
  if (category) {
    params.append('category', category);
  }
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/faqs/?${params.toString()}`);
};

export const getFAQ = async (faqId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/faqs/${faqId}`);
};

// ==================== Contact ====================
export const createContactMessage = async (contactData) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/contact/`, {
    method: 'POST',
    headers: getHeaders(false),
    body: JSON.stringify(contactData)
  });
  return handleResponse(response);
};

// ==================== Promotions ====================
export const getActivePromotions = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/promotions/active`);
};

export const applyPromoCode = async (promoData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/promotions/apply`, {
    method: 'POST',
    body: JSON.stringify(promoData)
  });
};

// ==================== Allergies ====================
export const getAllergies = async () => {
  // Public endpoint - no authentication required
  const response = await fetch(`${API_BASE_URL}/api/v1/allergies`, {
    method: 'GET',
    headers: getHeaders(false),
  });
  return handleResponse(response);
};

export const submitUserAllergies = async (allergies) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/user/allergies`, {
    method: 'POST',
    body: JSON.stringify({ allergies })
  });
};

export const updateUserAllergies = async (userId, allergies) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/users/${userId}/allergies`, {
    method: 'PUT',
    body: JSON.stringify({ allergies })
  });
};

// ==================== User Personalization ====================
export const getUserPersonalization = async (userId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/users/${userId}/personalization`);
};

export const updateUserPersonalization = async (userId, personalizationData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/users/${userId}/personalization`, {
    method: 'PUT',
    body: JSON.stringify(personalizationData)
  });
};

// ==================== Membership ====================
export const getActivePlan = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/membership/plan`);
};

export const subscribeToMembership = async (subscriptionData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/membership/subscribe`, {
    method: 'POST',
    body: JSON.stringify(subscriptionData)
  });
};

// ==================== Subscriptions ====================
export const getUserSubscription = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/subscriptions/me`);
};

export const getAllSubscriptions = async (skip = 0, limit = 100) => {
  const params = new URLSearchParams();
  params.append('skip', skip.toString());
  params.append('limit', limit.toString());
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/subscriptions/all?${params.toString()}`);
};

export const getPaymentHistory = async (skip = 0, limit = 100) => {
  const params = new URLSearchParams();
  params.append('skip', skip.toString());
  params.append('limit', limit.toString());
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/subscriptions/payments?${params.toString()}`);
};

export const getPaymentInvoice = async (paymentId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/subscriptions/payments/${paymentId}/invoice`);
};

export const retryPayment = async (paymentId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/subscriptions/payments/${paymentId}/retry`, {
    method: 'POST'
  });
};

export const changeSubscriptionPlan = async (planData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/subscriptions/change-plan`, {
    method: 'POST',
    body: JSON.stringify(planData)
  });
};

export const reactivateSubscription = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/subscriptions/reactivate`, {
    method: 'POST'
  });
};

export const cancelSubscription = async (subscriptionId = null) => {
  const params = subscriptionId ? `?subscription_id=${subscriptionId}` : '';
  return fetchWithAuth(`${API_BASE_URL}/api/v1/subscriptions/cancel${params}`, {
    method: 'POST'
  });
};

// ==================== Cart ====================
export const getCart = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/cart`);
};

export const addItemToCart = async (itemData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/cart/items`, {
    method: 'POST',
    body: JSON.stringify(itemData)
  });
};

export const updateCartItem = async (itemId, itemData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/cart/items/${itemId}`, {
    method: 'PUT',
    body: JSON.stringify(itemData)
  });
};

export const removeCartItem = async (itemId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/cart/items/${itemId}`, {
    method: 'DELETE'
  });
};

export const clearCart = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/cart`, {
    method: 'DELETE'
  });
};

export const createOrder = async (orderData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/orders`, {
    method: 'POST',
    body: JSON.stringify(orderData)
  });
};

export const createOrderFromCart = async (orderPayload) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/orders/from-cart`, {
    method: 'POST',
    body: JSON.stringify(orderPayload)
  });
};

export const createReservation = async (reservationData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/reservations/`, {
    method: 'POST',
    body: JSON.stringify(reservationData)
  });
};

export const listUserOrders = async (limit = 20, offset = 0) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  params.append('offset', offset.toString());

  return fetchWithAuth(`${API_BASE_URL}/api/v1/orders?${params.toString()}`);
};

export const getOrderDetails = async (orderId) => {
  if (!orderId) {
    throw new Error('Order ID is required to fetch order details.');
  }

  return fetchWithAuth(`${API_BASE_URL}/api/v1/orders/${orderId}`);
};

export const listReservations = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  if (params.restaurant_id) {
    queryParams.append('restaurant_id', params.restaurant_id);
  }
  if (params.limit) {
    queryParams.append('limit', params.limit.toString());
  }
  if (params.offset) {
    queryParams.append('offset', params.offset.toString());
  }
  if (params.sort) {
    queryParams.append('sort', params.sort);
  }

  return fetchWithAuth(`${API_BASE_URL}/api/v1/reservations/?${queryParams.toString()}`);
};

export const getReservationDetails = async (reservationId) => {
  if (!reservationId) {
    throw new Error('Reservation ID is required to fetch reservation details.');
  }

  return fetchWithAuth(`${API_BASE_URL}/api/v1/reservations/${reservationId}`);
};

// ==================== Cuisines ====================
export const listCuisines = async (limit = 20, offset = 0, sort = null) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  params.append('offset', offset.toString());
  if (sort) {
    params.append('sort', sort);
  }
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/cuisines/?${params.toString()}`);
};

export const getCuisine = async (cuisineId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/cuisines/${cuisineId}`);
};

// ==================== Restaurants ====================
export const listRestaurants = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  if (params.city) queryParams.append('city', params.city);
  if (params.min_rating !== undefined && params.min_rating !== null) {
    queryParams.append('min_rating', params.min_rating.toString());
  }
  if (params.limit) queryParams.append('limit', params.limit.toString());
  if (params.offset) queryParams.append('offset', params.offset.toString());
  if (params.sort) queryParams.append('sort', params.sort);
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/restaurants/?${queryParams.toString()}`);
};

export const getTopRatedRestaurants = async ({ limit = 10 } = {}) => {
  const params = new URLSearchParams();
  
  if (limit !== null && limit !== undefined) {
    params.append('limit', limit.toString());
  }

  return fetchWithAuth(`${API_BASE_URL}/api/v1/restaurants/top-rated?${params.toString()}`);
};

export const getNearbyRestaurants = async (latitude, longitude, params = {}) => {
  const queryParams = new URLSearchParams();
  queryParams.append('latitude', latitude.toString());
  queryParams.append('longitude', longitude.toString());
  
  if (params.radius_km) {
    queryParams.append('radius_km', params.radius_km.toString());
  }
  if (params.limit) {
    queryParams.append('limit', params.limit.toString());
  }
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/restaurants/nearby?${queryParams.toString()}`);
};

export const getRestaurant = async (restaurantId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/restaurants/${restaurantId}`);
};

// ==================== Dishes ====================
export const listMoods = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  if (params.limit !== undefined && params.limit !== null) {
    queryParams.append('limit', params.limit.toString());
  }
  if (params.offset !== undefined && params.offset !== null) {
    queryParams.append('offset', params.offset.toString());
  }
  if (params.sort) {
    queryParams.append('sort', params.sort);
  }
  
  const queryString = queryParams.toString();
  const url = `${API_BASE_URL}/api/v1/moods/${queryString ? `?${queryString}` : ''}`;
  
  return fetchWithAuth(url);
};

export const getMood = async (moodId) => {
  if (!moodId) {
    throw new Error('Mood ID is required to fetch mood details.');
  }
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/moods/${moodId}`);
};

export const listDishes = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  if (params.limit) queryParams.append('limit', params.limit.toString());
  if (params.offset) queryParams.append('offset', params.offset.toString());
  if (params.sort) queryParams.append('sort', params.sort);
  if (params.cuisine_id) queryParams.append('cuisine_id', params.cuisine_id);
  if (params.restaurant_id) queryParams.append('restaurant_id', params.restaurant_id);
  if (params.mood_id) queryParams.append('mood_id', params.mood_id);
  if (params.min_rating) queryParams.append('min_rating', params.min_rating.toString());
  if (params.max_price) queryParams.append('max_price', params.max_price.toString());
  if (params.is_featured !== undefined && params.is_featured !== null) {
    queryParams.append('is_featured', params.is_featured.toString());
  }
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/dishes/?${queryParams.toString()}`);
};

export const listMenuCategories = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/menu/categories`);
};

export const getCompleteMenu = async (includeDishes = true) => {
  const queryParams = new URLSearchParams();
  if (includeDishes !== undefined && includeDishes !== null) {
    queryParams.append('include_dishes', includeDishes.toString());
  }
  
  const queryString = queryParams.toString();
  const url = `${API_BASE_URL}/api/v1/menu${queryString ? `?${queryString}` : ''}`;
  
  return fetchWithAuth(url);
};

export const getCompleteMenuWithCategories = async (includeDishes = true) => {
  // Backward compatibility: use the new endpoint
  return getCompleteMenu(includeDishes);
};

export const getMenuSummary = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/menu/summary`);
};

export const getMenuStructure = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/menu/structure`);
};

export const getMenuCategoryDetails = async (categoryName, params = {}) => {
  const queryParams = new URLSearchParams();

  if (params.limit !== undefined && params.limit !== null) {
    queryParams.append('limit', params.limit.toString());
  }
  if (params.offset !== undefined && params.offset !== null) {
    queryParams.append('offset', params.offset.toString());
  }
  if (params.sort) {
    queryParams.append('sort', params.sort);
  }
  if (params.cuisine_id) {
    queryParams.append('cuisine_id', params.cuisine_id);
  }
  if (params.restaurant_id) {
    queryParams.append('restaurant_id', params.restaurant_id);
  }
  if (params.mood_id) {
    queryParams.append('mood_id', params.mood_id);
  }
  if (params.min_rating !== undefined && params.min_rating !== null) {
    queryParams.append('min_rating', params.min_rating.toString());
  }
  if (params.max_price !== undefined && params.max_price !== null) {
    queryParams.append('max_price', params.max_price.toString());
  }
  if (params.is_featured !== undefined && params.is_featured !== null) {
    queryParams.append('is_featured', params.is_featured.toString());
  }

  const encodedCategory = encodeURIComponent(categoryName);
  const queryString = queryParams.toString();
  const url = `${API_BASE_URL}/api/v1/menu/categories/${encodedCategory}${queryString ? `?${queryString}` : ''}`;
  
  return fetchWithAuth(url);
};

export const listDishesByMenuCategory = async (categoryName, params = {}) => {
  const queryParams = new URLSearchParams();

  if (params.limit !== undefined && params.limit !== null) {
    queryParams.append('limit', params.limit.toString());
  }
  if (params.offset !== undefined && params.offset !== null) {
    queryParams.append('offset', params.offset.toString());
  }
  if (params.sort) {
    queryParams.append('sort', params.sort);
  }
  if (params.cuisine_id) {
    queryParams.append('cuisine_id', params.cuisine_id);
  }
  if (params.restaurant_id) {
    queryParams.append('restaurant_id', params.restaurant_id);
  }
  if (params.mood_id) {
    queryParams.append('mood_id', params.mood_id);
  }
  if (params.min_rating !== undefined && params.min_rating !== null) {
    queryParams.append('min_rating', params.min_rating.toString());
  }
  if (params.max_price !== undefined && params.max_price !== null) {
    queryParams.append('max_price', params.max_price.toString());
  }
  if (params.is_featured !== undefined && params.is_featured !== null) {
    queryParams.append('is_featured', params.is_featured.toString());
  }

  const encodedCategory = encodeURIComponent(categoryName);
  const queryString = queryParams.toString();
  const url = `${API_BASE_URL}/api/v1/menu/categories/${encodedCategory}/dishes${queryString ? `?${queryString}` : ''}`;
  
  return fetchWithAuth(url);
};

export const getFeaturedDishes = async (limit = 10) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/dishes/featured?${params.toString()}`);
};

export const getFeaturedDishOfTheWeek = async (week = null, limit = 10) => {
  const params = new URLSearchParams();
  if (week) {
    params.append('week', week);
  }
  params.append('limit', limit.toString());
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/featured/?${params.toString()}`);
};

export const getTopRatedDishes = async (limit = 10) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/dishes/top-rated?${params.toString()}`);
};

export const getDishesByCuisine = async (cuisineId, params = {}) => {
  const queryParams = new URLSearchParams();
  
  if (params.limit) queryParams.append('limit', params.limit.toString());
  if (params.offset) queryParams.append('offset', params.offset.toString());
  if (params.sort) queryParams.append('sort', params.sort);
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/dishes/by-cuisine/${cuisineId}?${queryParams.toString()}`);
};

export const getDishesByMood = async (moodId, params = {}) => {
  const queryParams = new URLSearchParams();
  
  if (params.limit) queryParams.append('limit', params.limit.toString());
  if (params.offset) queryParams.append('offset', params.offset.toString());
  if (params.sort) queryParams.append('sort', params.sort);
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/dishes/by-mood/${moodId}?${queryParams.toString()}`);
};

export const getDish = async (dishId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/dishes/${dishId}`);
};

// ==================== Favorites ====================
export const addFavorite = async (dishId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/favorites/`, {
    method: 'POST',
    body: JSON.stringify({ dish_id: dishId })
  });
};

export const removeFavorite = async (dishId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/favorites/${dishId}`, {
    method: 'DELETE'
  });
};

export const checkFavorite = async (dishId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/favorites/check/${dishId}`);
};

// ==================== Notifications ====================
export const getNotifications = async (limit = 20, offset = 0, sort = null) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  params.append('offset', offset.toString());
  if (sort) {
    params.append('sort', sort);
  }
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/notifications?${params.toString()}`);
};

export const getUnreadCount = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/unread-count`);
};

export const markAllNotificationsRead = async () => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/mark-all-read`, {
    method: 'PUT'
  });
};

export const markNotificationRead = async (notificationId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/${notificationId}/read`, {
    method: 'PUT'
  });
};

// ==================== Dish Reviews ====================
export const getDishReviews = async (dishId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/dishes/${dishId}/reviews`);
};

export const createDishReview = async (dishId, reviewData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/dishes/${dishId}/reviews`, {
    method: 'POST',
    body: JSON.stringify(reviewData)
  });
};

export const updateReview = async (reviewId, reviewData) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/reviews/${reviewId}`, {
    method: 'PUT',
    body: JSON.stringify(reviewData)
  });
};

export const deleteReview = async (reviewId) => {
  return fetchWithAuth(`${API_BASE_URL}/api/v1/reviews/${reviewId}`, {
    method: 'DELETE'
  });
};

// ==================== Global Search ====================
export const globalSearch = async (query, limit = 10) => {
  if (!query || query.trim().length < 2) {
    return { results: [] };
  }
  
  const params = new URLSearchParams();
  params.append('q', query.trim());
  if (limit) {
    params.append('limit', limit.toString());
  }
  
  return fetchWithAuth(`${API_BASE_URL}/api/v1/search/?${params.toString()}`);
};

