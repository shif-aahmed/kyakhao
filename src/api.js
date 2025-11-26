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

// Helper function to get auth token
const getAuthToken = () => {
  return sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
};

// Helper function to get headers
const getHeaders = (includeAuth = true) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

// Helper function to handle response
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || errorData.message || `Request failed: ${response.statusText}`);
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

// ==================== FAQs ====================
export const getFAQs = async (skip = 0, limit = 100, category = null) => {
  const params = new URLSearchParams();
  params.append('skip', skip.toString());
  params.append('limit', limit.toString());
  if (category) {
    params.append('category', category);
  }
  
  const response = await fetch(`${API_BASE_URL}/api/v1/faqs/?${params.toString()}`);
  return handleResponse(response);
};

export const getFAQ = async (faqId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/faqs/${faqId}`);
  return handleResponse(response);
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
  const response = await fetch(`${API_BASE_URL}/api/v1/promotions/active`);
  return handleResponse(response);
};

export const applyPromoCode = async (promoData) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/promotions/apply`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(promoData)
  });
  return handleResponse(response);
};

// ==================== Allergies ====================
export const getAllergies = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/allergies`);
  return handleResponse(response);
};

export const submitUserAllergies = async (allergies) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/user/allergies`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ allergies })
  });
  return handleResponse(response);
};

// ==================== User Personalization ====================
export const getUserPersonalization = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/users/${userId}/personalization`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const updateUserPersonalization = async (userId, personalizationData) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/users/${userId}/personalization`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(personalizationData)
  });
  return handleResponse(response);
};

// ==================== Membership ====================
export const getActivePlan = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/membership/plan`);
  return handleResponse(response);
};

export const subscribeToMembership = async (subscriptionData) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/membership/subscribe`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(subscriptionData)
  });
  return handleResponse(response);
};

// ==================== Subscriptions ====================
export const getUserSubscription = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/me`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const getAllSubscriptions = async (skip = 0, limit = 100) => {
  const params = new URLSearchParams();
  params.append('skip', skip.toString());
  params.append('limit', limit.toString());
  
  const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/all?${params.toString()}`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const getPaymentHistory = async (skip = 0, limit = 100) => {
  const params = new URLSearchParams();
  params.append('skip', skip.toString());
  params.append('limit', limit.toString());
  
  const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/payments?${params.toString()}`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const getPaymentInvoice = async (paymentId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/payments/${paymentId}/invoice`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const retryPayment = async (paymentId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/payments/${paymentId}/retry`, {
    method: 'POST',
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const changeSubscriptionPlan = async (planData) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/change-plan`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(planData)
  });
  return handleResponse(response);
};

export const reactivateSubscription = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/reactivate`, {
    method: 'POST',
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const cancelSubscription = async (subscriptionId = null) => {
  const params = subscriptionId ? `?subscription_id=${subscriptionId}` : '';
  const response = await fetch(`${API_BASE_URL}/api/v1/subscriptions/cancel${params}`, {
    method: 'POST',
    headers: getHeaders()
  });
  return handleResponse(response);
};

// ==================== Cart ====================
export const getCart = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/cart`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const addItemToCart = async (itemData) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/cart/items`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(itemData)
  });
  return handleResponse(response);
};

export const updateCartItem = async (itemId, itemData) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/cart/items/${itemId}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(itemData)
  });
  return handleResponse(response);
};

export const removeCartItem = async (itemId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/cart/items/${itemId}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const clearCart = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/cart`, {
    method: 'DELETE',
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const createOrderFromCart = async (orderPayload) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/orders/from-cart`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(orderPayload)
  });
  return handleResponse(response);
};

export const createReservation = async (reservationData) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/reservations`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(reservationData)
  });
  return handleResponse(response);
};

export const listUserOrders = async (limit = 20, offset = 0) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  params.append('offset', offset.toString());

  const response = await fetch(`${API_BASE_URL}/api/v1/orders?${params.toString()}`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const getOrderDetails = async (orderId) => {
  if (!orderId) {
    throw new Error('Order ID is required to fetch order details.');
  }

  const response = await fetch(`${API_BASE_URL}/api/v1/orders/${orderId}`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const getReservationDetails = async (reservationId) => {
  if (!reservationId) {
    throw new Error('Reservation ID is required to fetch reservation details.');
  }

  const response = await fetch(`${API_BASE_URL}/api/v1/reservations/${reservationId}`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

// ==================== Cuisines ====================
export const listCuisines = async (limit = 20, offset = 0, sort = null) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  params.append('offset', offset.toString());
  if (sort) {
    params.append('sort', sort);
  }
  
  const response = await fetch(`${API_BASE_URL}/api/v1/cuisines/?${params.toString()}`);
  return handleResponse(response);
};

export const getCuisine = async (cuisineId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/cuisines/${cuisineId}`);
  return handleResponse(response);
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
  
  const response = await fetch(`${API_BASE_URL}/api/v1/restaurants/?${queryParams.toString()}`);
  return handleResponse(response);
};

export const getTopRatedRestaurants = async ({ limit = 10, offset = 0, sort = null } = {}) => {
  const params = new URLSearchParams();
  
  if (limit !== null && limit !== undefined) {
    params.append('limit', limit.toString());
  }

  if (offset !== null && offset !== undefined) {
    params.append('offset', offset.toString());
  }

  if (sort) {
    params.append('sort', sort);
  }

  const response = await fetch(`${API_BASE_URL}/api/v1/restaurants/top-rated?${params.toString()}`);
  return handleResponse(response);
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
  
  const response = await fetch(`${API_BASE_URL}/api/v1/restaurants/nearby?${queryParams.toString()}`);
  return handleResponse(response);
};

export const getRestaurant = async (restaurantId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/restaurants/${restaurantId}`);
  return handleResponse(response);
};

// ==================== Dishes ====================
export const listMoods = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/moods`);
  return handleResponse(response);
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
  
  const response = await fetch(`${API_BASE_URL}/api/v1/dishes/?${queryParams.toString()}`);
  return handleResponse(response);
};

export const listMenuCategories = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/menu/categories`);
  return handleResponse(response);
};

export const getCompleteMenuWithCategories = async (includeDishes = true) => {
  const queryParams = new URLSearchParams();
  queryParams.append('include_dishes', includeDishes ? 'true' : 'false');

  const response = await fetch(`${API_BASE_URL}/api/v1/menu/categories?${queryParams.toString()}`);
  return handleResponse(response);
};

export const getMenuSummary = () => getCompleteMenuWithCategories(false);

export const getMenuCategoryDetails = async (categoryName, params = {}) => {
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

  const encodedCategory = encodeURIComponent(categoryName);
  const response = await fetch(
    `${API_BASE_URL}/api/v1/menu/categories/${encodedCategory}?${queryParams.toString()}`
  );
  return handleResponse(response);
};

export const listDishesByMenuCategory = async (categoryName, params = {}) => {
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

  const encodedCategory = encodeURIComponent(categoryName);
  const response = await fetch(
    `${API_BASE_URL}/api/v1/menu/categories/${encodedCategory}/dishes?${queryParams.toString()}`
  );
  return handleResponse(response);
};

export const getFeaturedDishes = async (limit = 10) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  
  const response = await fetch(`${API_BASE_URL}/api/v1/dishes/featured?${params.toString()}`);
  return handleResponse(response);
};

export const getFeaturedDishOfTheWeek = async (week = null, limit = 10) => {
  const params = new URLSearchParams();
  if (week) {
    params.append('week', week);
  }
  params.append('limit', limit.toString());
  
  const response = await fetch(`${API_BASE_URL}/api/v1/featured/?${params.toString()}`);
  return handleResponse(response);
};

export const getTopRatedDishes = async (limit = 10) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  
  const response = await fetch(`${API_BASE_URL}/api/v1/dishes/top-rated?${params.toString()}`);
  return handleResponse(response);
};

export const getDishesByCuisine = async (cuisineId, params = {}) => {
  const queryParams = new URLSearchParams();
  
  if (params.limit) queryParams.append('limit', params.limit.toString());
  if (params.offset) queryParams.append('offset', params.offset.toString());
  if (params.sort) queryParams.append('sort', params.sort);
  
  const response = await fetch(`${API_BASE_URL}/api/v1/dishes/by-cuisine/${cuisineId}?${queryParams.toString()}`);
  return handleResponse(response);
};

export const getDishesByMood = async (moodId, params = {}) => {
  const queryParams = new URLSearchParams();
  
  if (params.limit) queryParams.append('limit', params.limit.toString());
  if (params.offset) queryParams.append('offset', params.offset.toString());
  if (params.sort) queryParams.append('sort', params.sort);
  
  const response = await fetch(`${API_BASE_URL}/api/v1/dishes/by-mood/${moodId}?${queryParams.toString()}`);
  return handleResponse(response);
};

export const getDish = async (dishId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/dishes/${dishId}`);
  return handleResponse(response);
};

// ==================== Favorites ====================
export const addFavorite = async (dishId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/favorites/`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ dish_id: dishId })
  });
  return handleResponse(response);
};

export const removeFavorite = async (dishId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/favorites/${dishId}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const checkFavorite = async (dishId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/favorites/check/${dishId}`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

// ==================== Notifications ====================
export const getNotifications = async (limit = 20, offset = 0, sort = null) => {
  const params = new URLSearchParams();
  params.append('limit', limit.toString());
  params.append('offset', offset.toString());
  if (sort) {
    params.append('sort', sort);
  }
  
  const response = await fetch(`${API_BASE_URL}/api/v1/notifications/?${params.toString()}`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const getUnreadCount = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/notifications/unread-count`, {
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const markAllNotificationsRead = async () => {
  const response = await fetch(`${API_BASE_URL}/api/v1/notifications/mark-all-read`, {
    method: 'PUT',
    headers: getHeaders()
  });
  return handleResponse(response);
};

export const markNotificationRead = async (notificationId) => {
  const response = await fetch(`${API_BASE_URL}/api/v1/notifications/${notificationId}/read`, {
    method: 'PUT',
    headers: getHeaders()
  });
  return handleResponse(response);
};

