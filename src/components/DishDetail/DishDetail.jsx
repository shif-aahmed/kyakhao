import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStar, 
  faHeart, 
  faShare, 
  faMinus, 
  faPlus,
  faArrowLeft,
  faArrowRight,
  faUtensils
} from '@fortawesome/free-solid-svg-icons';
import { 
  faFacebook,
  faTwitter,
  faInstagram,
  faPinterest
} from '@fortawesome/free-brands-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';
import { createDishReview, getDishReviews, updateReview, deleteReview, getDish, checkFavorite, addFavorite, removeFavorite, listDishes } from '../../api';
import './DishDetail.css';

const DishDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [dish, setDish] = useState(null);
  const [dishLoading, setDishLoading] = useState(true);
  const [dishError, setDishError] = useState(null);
  const [isAddingFavorite, setIsAddingFavorite] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewVisitDate, setReviewVisitDate] = useState('');
  const [reviewSpiceLevel, setReviewSpiceLevel] = useState('');
  const [reviewDeliveryTime, setReviewDeliveryTime] = useState('');
  const [reviewCompanionType, setReviewCompanionType] = useState('');
  const [reviewPhotos, setReviewPhotos] = useState([]);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewsError, setReviewsError] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const [editReviewRating, setEditReviewRating] = useState(0);
  const [editReviewTitle, setEditReviewTitle] = useState('');
  const [editReviewComment, setEditReviewComment] = useState('');
  const [editReviewVisitDate, setEditReviewVisitDate] = useState('');
  const [editReviewSpiceLevel, setEditReviewSpiceLevel] = useState('');
  const [editReviewDeliveryTime, setEditReviewDeliveryTime] = useState('');
  const [editReviewCompanionType, setEditReviewCompanionType] = useState('');
  const [editReviewPhotos, setEditReviewPhotos] = useState([]);
  const [isUpdatingReview, setIsUpdatingReview] = useState(false);
  const [updateReviewError, setUpdateReviewError] = useState('');
  const [updateReviewSuccess, setUpdateReviewSuccess] = useState(false);
  const [deletingReviewId, setDeletingReviewId] = useState(null);

  const [relatedDishes, setRelatedDishes] = useState([]);
  const [relatedDishesLoading, setRelatedDishesLoading] = useState(false);

  // Fetch related dishes from API
  useEffect(() => {
    const fetchRelatedDishes = async () => {
      if (!dish || !dish.id) return;
      
      try {
        setRelatedDishesLoading(true);
        
        // Fetch dishes from the same restaurant or similar dishes
        const params = {
          limit: 12,
          offset: 0
        };
        
        if (dish.restaurant_id) {
          params.restaurant_id = dish.restaurant_id;
        }
        if (dish.cuisine_id) {
          params.cuisine_id = dish.cuisine_id;
        }
        
        const data = await listDishes(params);
        
        // Handle different response formats
        let dishesData = [];
        
        if (Array.isArray(data)) {
          dishesData = data;
        } else if (data && Array.isArray(data.items)) {
          dishesData = data.items;
        } else if (data && Array.isArray(data.dishes)) {
          dishesData = data.dishes;
        } else if (data && data.data && Array.isArray(data.data)) {
          dishesData = data.data;
        }
        
        // Filter out current dish and map to component format
        const mappedDishes = dishesData
          .filter(d => d.id !== dish.id)
          .slice(0, 12)
          .map((item) => ({
            id: item.id,
            image: item.image || item.image_url || item.photo || 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80',
            title: item.name || item.title || item.dish_name || 'Unknown Dish',
            description: item.description || item.details || '',
            restaurant: item.restaurant?.name || item.restaurant_name || 'Unknown Restaurant',
            rating: item.rating || item.average_rating || 0,
            reviews: item.review_count || item.reviews || 0,
            calories: item.calories || 0,
            price: item.price || 0,
            tags: item.tags || []
          }));
        
        setRelatedDishes(mappedDishes);
      } catch (err) {
        console.error('Error fetching related dishes:', err);
        setRelatedDishes([]);
      } finally {
        setRelatedDishesLoading(false);
      }
    };

    fetchRelatedDishes();
  }, [dish]);

  // Fallback food items (used when API fails or no related dishes)
  const foodItems = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      title: "Butter Chicken",
      description: "Creamy tomato-based curry with tender chicken pieces, a North Indian classic",
      restaurant: "Punjabi Dhaba",
      rating: 4.7,
      reviews: 89,
      calories: 520,
      price: 18.99,
      tags: ["Spicy", "Chef's Special"]
    },
    {
      id: 29,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      title: "Butter Chicken",
      description: "Experience our signature Butter Chicken with a unique blend of spices.",
      restaurant: "Zouk",
      rating: 4.8,
      reviews: 234,
      calories: 520,
      price: 19.99,
      tags: ["Spicy", "Non Veg"]
    },
    {
      id: 30,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      title: "Butter Chicken",
      description: "Classic Butter Chicken served with our special sauce and fresh naan.",
      restaurant: "Howdy",
      rating: 4.6,
      reviews: 156,
      calories: 520,
      price: 18.50,
      tags: ["Spicy", "Non Veg"]
    },
    {
      id: 31,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      title: "Butter Chicken",
      description: "Premium Butter Chicken with authentic flavors and rich creamy sauce.",
      restaurant: "McDon",
      rating: 4.5,
      reviews: 312,
      calories: 520,
      price: 17.99,
      tags: ["Spicy", "Non Veg"]
    },
    {
      id: 2,
      image: "https://plus.unsplash.com/premium_photo-1668771085743-1d2d19818140?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
      title: "Margherita Pizza",
      description: "Classic Italian pizza with fresh mozzarella, tomato sauce, and basil",
      restaurant: "Pizzeria Roma",
      rating: 4.5,
      reviews: 156,
      calories: 420,
      price: 14.50,
      tags: ["Vegetarian"]
    },
    {
      id: 32,
      image: "https://plus.unsplash.com/premium_photo-1668771085743-1d2d19818140?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
      title: "Margherita Pizza",
      description: "Experience our signature Margherita Pizza with fresh ingredients and authentic Italian flavors.",
      restaurant: "Zouk",
      rating: 4.6,
      reviews: 278,
      calories: 420,
      price: 15.99,
      tags: ["Vegetarian"]
    },
    {
      id: 33,
      image: "https://plus.unsplash.com/premium_photo-1668771085743-1d2d19818140?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
      title: "Margherita Pizza",
      description: "Classic Margherita Pizza served with our special sauce and fresh basil.",
      restaurant: "Howdy",
      rating: 4.4,
      reviews: 189,
      calories: 420,
      price: 14.99,
      tags: ["Vegetarian"]
    },
    {
      id: 34,
      image: "https://plus.unsplash.com/premium_photo-1668771085743-1d2d19818140?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
      title: "Margherita Pizza",
      description: "Premium Margherita Pizza with authentic flavors and premium mozzarella.",
      restaurant: "McDon",
      rating: 4.5,
      reviews: 423,
      calories: 420,
      price: 16.50,
      tags: ["Vegetarian"]
    },
    {
      id: 9,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1998",
      title: "Chicken Burger",
      description: "Juicy chicken patty cooked in smoky, creamy sauce with herbs and spices. Served in soft buns for a bold, tasty bite!",
      restaurant: "Burger Palace",
      rating: 4.9,
      reviews: 2952,
      calories: 520,
      price: 18.99,
      tags: ["Spicy", "Non Veg", "Fried", "Mild"]
    },
    {
      id: 26,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1998",
      title: "Chicken Burger",
      description: "Experience our signature Chicken Burger with a unique blend of spices and creamy sauce.",
      restaurant: "Zouk",
      rating: 4.8,
      reviews: 1245,
      calories: 520,
      price: 19.99,
      tags: ["Spicy", "Non Veg", "Fried"]
    },
    {
      id: 27,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1998",
      title: "Chicken Burger",
      description: "Classic Chicken Burger served with our special sauce and fresh vegetables.",
      restaurant: "Howdy",
      rating: 4.7,
      reviews: 892,
      calories: 520,
      price: 17.99,
      tags: ["Non Veg", "Fried", "Mild"]
    },
    {
      id: 28,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1998",
      title: "Chicken Burger",
      description: "Premium Chicken Burger with crispy patty and our signature toppings.",
      restaurant: "McDon",
      rating: 4.6,
      reviews: 2156,
      calories: 520,
      price: 16.99,
      tags: ["Non Veg", "Fried"]
    },
    {
      id: 25,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1998",
      title: "Beef Burger",
      description: "Juicy beef patty with fresh lettuce, tomato, and special sauce",
      restaurant: "Burger Palace",
      rating: 4.6,
      reviews: 52,
      calories: 520,
      price: 13.99,
      tags: ["Chef's Special"]
    },
    {
      id: 10,
      image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      title: "Caesar Salad",
      description: "Fresh romaine lettuce with parmesan cheese and croutons",
      restaurant: "Garden Fresh",
      rating: 4.1,
      reviews: 45,
      calories: 320,
      price: 11.50,
      tags: ["Vegetarian", "Gluten-Free"]
    },
    {
      id: 11,
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      title: "Chicken Wings",
      description: "Crispy buffalo wings with spicy sauce and blue cheese dip",
      restaurant: "Wing Stop",
      rating: 4.5,
      reviews: 78,
      calories: 450,
      price: 16.99,
      tags: ["Spicy"]
    },
    {
      id: 12,
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      title: "Fish & Chips",
      description: "Beer-battered cod with crispy fries and tartar sauce",
      restaurant: "The Fish House",
      rating: 4.3,
      reviews: 62,
      calories: 680,
      price: 17.50,
      tags: ["Chef's Special"]
    }
  ];

  // Fetch reviews for the dish
  useEffect(() => {
    const fetchReviews = async () => {
      if (!dish || !dish.id) return;
      
      try {
        setReviewsLoading(true);
        setReviewsError(null);
        
        const data = await getDishReviews(dish.id);
        
        // Handle different response formats
        let reviewsData = [];
        
        if (typeof data === 'string') {
          try {
            reviewsData = JSON.parse(data);
          } catch (e) {
            reviewsData = [];
          }
        } else if (Array.isArray(data)) {
          reviewsData = data;
        } else if (data && Array.isArray(data.data)) {
          reviewsData = data.data;
        } else if (data && Array.isArray(data.reviews)) {
          reviewsData = data.reviews;
        } else {
          reviewsData = [];
        }
        
        setReviews(reviewsData);
      } catch (error) {
        console.error('Error fetching reviews:', error);
        setReviewsError(error.message || 'Failed to load reviews');
        setReviews([]);
      } finally {
        setReviewsLoading(false);
      }
    };

    if (dish && dish.id) {
      fetchReviews();
    }
  }, [dish]);

  // Fetch dish details from API
  useEffect(() => {
    const fetchDish = async () => {
      if (!id) return;
      
      try {
        setDishLoading(true);
        setDishError(null);
        
        const data = await getDish(id);
        
        // Handle different response formats
        let dishData = null;
        
        if (typeof data === 'string') {
          try {
            dishData = JSON.parse(data);
          } catch (e) {
            dishData = null;
          }
        } else if (data && data.data) {
          dishData = data.data;
        } else if (data && data.dish) {
          dishData = data.dish;
        } else {
          dishData = data;
        }
        
        if (dishData) {
          // Map API response to component format
          const mappedDish = {
            id: dishData.id || dishData.dish_id || id,
            name: dishData.name || dishData.title || dishData.dish_name || 'Unknown Dish',
            rating: dishData.rating || dishData.average_rating || dishData.avg_rating || 0,
            reviews: dishData.reviews_count || dishData.review_count || dishData.reviews || 0,
            price: dishData.price || dishData.unit_price || 0,
            calories: dishData.calories || 520,
            description: dishData.description || dishData.details || '',
            images: dishData.images || (dishData.image || dishData.image_url || dishData.photo ? [dishData.image || dishData.image_url || dishData.photo] : []),
            restaurant: dishData.restaurant?.name || dishData.restaurant_name || dishData.restaurant || 'Unknown Restaurant',
            cuisine: dishData.cuisine?.name || dishData.cuisine_name || dishData.cuisine || 'International',
            prepTime: dishData.prep_time || dishData.prepTime || dishData.preparation_time || '25 mins',
            tags: dishData.tags || dishData.categories || []
          };
          
          // Ensure images array has at least one image
          if (mappedDish.images.length === 0) {
            mappedDish.images = ["https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop"];
          }
          
          setDish(mappedDish);
        } else {
          throw new Error('Invalid dish data received');
        }
      } catch (err) {
        console.error('Error fetching dish:', err);
        setDishError(err.message || 'Failed to load dish');
        setDish(null);
      } finally {
        setDishLoading(false);
      }
    };

    fetchDish();
  }, [id]);

  // Map restaurant names to IDs for navigation
  const getRestaurantId = (restaurantName) => {
    const restaurantIdMap = {
      "Punjabi Dhaba": 1,
      "Pizzeria Roma": 2,
      "El Fuego": 3,
      "Sakura Sushi": 4,
      "Green Garden": 5,
      "Sweet Indulgence": 6,
      "Deccan Spice": 7,
      "Thai Orchid": 8,
      "Burger Palace": 9,
      "Garden Fresh": 10,
      "Wing Stop": 11,
      "The Fish House": 12,
      "Tokyo Ramen": 13,
      "Athens Cafe": 14,
      "Smokehouse": 15,
      "Mediterranean Delight": 16,
      "Spice Garden": 17,
      "Bella Italia": 18,
      "Zen Garden": 19,
      "Royal Indian": 20,
      "Health Hub": 21,
      "Steakhouse Prime": 22,
      "Wok Express": 23,
      "Dessert Dreams": 24,
      "Zouk": 25,
      "Howdy": 26,
      "McDon": 27
    };
    return restaurantIdMap[restaurantName] || 1; // Default to ID 1 if not found
  };

  // Helper function to create restaurant data for navigation
  const createRestaurantData = (foodItem) => {
    return {
      id: getRestaurantId(foodItem.restaurant),
      name: foodItem.restaurant,
      cuisine: (dish && dish.cuisine) || "International",
      location: "City Center",
      rating: foodItem.rating,
      reviews: foodItem.reviews,
      image: foodItem.image,
      premium: foodItem.rating >= 4.5
    };
  };

  // Find food items that match the current dish name
  // Always show exactly 3 restaurant cards
  const dishesToUse = relatedDishes.length > 0 ? relatedDishes : foodItems;
  let availableRestaurants = [];
  if (dish && dish.name) {
    availableRestaurants = dishesToUse.filter(item => 
      item.title.toLowerCase() === dish.name.toLowerCase()
    );
    
    // If no exact matches, show items from the same restaurant
    if (availableRestaurants.length === 0 && dish.restaurant) {
      availableRestaurants = dishesToUse.filter(item => 
        item.restaurant.toLowerCase() === dish.restaurant.toLowerCase()
      );
    }
  }
  
  // If still no matches, show first 3 items as fallback
  if (availableRestaurants.length === 0) {
    availableRestaurants = dishesToUse.slice(0, 3);
  }
  
  // Always show exactly 3 restaurants (duplicate if needed, or take first 3)
  if (availableRestaurants.length < 3) {
    // If we have less than 3, duplicate the last one or add from general list
    while (availableRestaurants.length < 3 && dishesToUse.length > 0) {
      const additionalItem = dishesToUse.find(item => 
        !availableRestaurants.some(existing => existing.id === item.id)
      );
      if (additionalItem) {
        availableRestaurants.push(additionalItem);
      } else {
        break;
      }
    }
  }
  
  // Limit to exactly 3 restaurants
  availableRestaurants = availableRestaurants.slice(0, 3);

  // Handle image navigation
  const handlePreviousImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? dish.images.length - 1 : prevIndex - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === dish.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handleThumbnailClick = (index) => {
    setCurrentImageIndex(index);
  };

  // Reset image index when dish changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [dish]);

  // Check if dish is in favorites
  useEffect(() => {
    const checkFavoriteStatus = async () => {
      if (!dish || !dish.id) return;
      
      try {
        const data = await checkFavorite(dish.id);
        
        if (!data) {
          // If check fails, assume not in favorites
          setIsWishlisted(false);
          return;
        }
        
        // Handle different response formats
        let isFavorite = false;
        
        if (typeof data === 'string') {
          try {
            const parsed = JSON.parse(data);
            isFavorite = parsed.is_favorite || parsed.isFavorite || parsed.favorite || false;
          } catch (e) {
            // If string is "true" or "false", parse it
            isFavorite = data.toLowerCase() === 'true';
          }
        } else if (typeof data === 'boolean') {
          isFavorite = data;
        } else if (data && typeof data === 'object') {
          isFavorite = data.is_favorite || data.isFavorite || data.favorite || data.data === true || false;
        }
        
        setIsWishlisted(isFavorite);
      } catch (err) {
        console.error('Error checking favorite status:', err);
        // On error, assume not in favorites
        setIsWishlisted(false);
      }
    };

    checkFavoriteStatus();
  }, [dish]);

  if (dishLoading) {
    return (
      <div className="dish-detail-page">
        <div className="dish-loading">Loading dish details...</div>
      </div>
    );
  }

  if (dishError || !dish) {
    return (
      <div className="dish-detail-page">
        <div className="dish-not-found">
          <h2>Dish not found</h2>
          <p>{dishError || `Dish ID: ${id}`}</p>
          <button onClick={() => navigate('/')}>Go back to home</button>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    // Add to cart logic
    console.log('Added to cart:', { dish, quantity });
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess(false);

    if (!reviewRating || reviewRating < 1 || reviewRating > 5) {
      setReviewError('Please select a rating between 1 and 5');
      return;
    }

    if (!reviewTitle || !reviewTitle.trim()) {
      setReviewError('Please provide a review title');
      return;
    }

    if (!reviewComment || !reviewComment.trim()) {
      setReviewError('Please write a review comment');
      return;
    }

    if (!dish || !dish.id) {
      setReviewError('Dish information is missing');
      return;
    }

    setIsSubmittingReview(true);

    try {
      const reviewData = {
        rating: reviewRating,
        title: reviewTitle.trim(),
        comment: reviewComment.trim(),
      };

      if (reviewVisitDate) {
        reviewData.visit_date = reviewVisitDate;
      }
      if (reviewSpiceLevel) {
        reviewData.spice_level = reviewSpiceLevel;
      }
      if (reviewDeliveryTime) {
        reviewData.delivery_time = reviewDeliveryTime;
      }
      if (reviewCompanionType) {
        reviewData.companion_type = reviewCompanionType;
      }
      if (reviewPhotos.length > 0) {
        reviewData.photos = reviewPhotos;
      }

      await createDishReview(dish.id, reviewData);

      setReviewSuccess(true);
      // Reset form
      setReviewRating(0);
      setReviewTitle('');
      setReviewComment('');
      setReviewVisitDate('');
      setReviewSpiceLevel('');
      setReviewDeliveryTime('');
      setReviewCompanionType('');
      setReviewPhotos([]);
      
      // Refresh reviews after successful submission
      try {
        const reviewsData = await getDishReviews(dish.id);
        let reviewsList = [];
        if (typeof reviewsData === 'string') {
          try {
            reviewsList = JSON.parse(reviewsData);
          } catch (e) {
            reviewsList = [];
          }
        } else if (Array.isArray(reviewsData)) {
          reviewsList = reviewsData;
        } else if (reviewsData && Array.isArray(reviewsData.data)) {
          reviewsList = reviewsData.data;
        } else if (reviewsData && Array.isArray(reviewsData.reviews)) {
          reviewsList = reviewsData.reviews;
        }
        setReviews(reviewsList);
      } catch (err) {
        console.error('Error refreshing reviews:', err);
      }
      
      // Close modal after 2 seconds
      setTimeout(() => {
        setShowReviewModal(false);
        setReviewSuccess(false);
      }, 2000);
    } catch (error) {
      console.error('Review submission error:', error);
      setReviewError(error?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
    setEditReviewRating(review.rating || review.rating_value || 0);
    setEditReviewTitle(review.title || '');
    setEditReviewComment(review.comment || review.text || review.review_text || '');
    setEditReviewVisitDate(review.visit_date || '');
    setEditReviewSpiceLevel(review.spice_level || '');
    setEditReviewDeliveryTime(review.delivery_time || '');
    setEditReviewCompanionType(review.companion_type || '');
    setEditReviewPhotos(review.photos || []);
    setUpdateReviewError('');
    setUpdateReviewSuccess(false);
  };

  const handleUpdateReview = async (e) => {
    e.preventDefault();
    setUpdateReviewError('');
    setUpdateReviewSuccess(false);

    if (!editingReview) return;

    if (!editReviewRating || editReviewRating < 1 || editReviewRating > 5) {
      setUpdateReviewError('Please select a rating between 1 and 5');
      return;
    }

    if (!editReviewTitle || !editReviewTitle.trim()) {
      setUpdateReviewError('Please provide a review title');
      return;
    }

    if (!editReviewComment || !editReviewComment.trim()) {
      setUpdateReviewError('Please write a review comment');
      return;
    }

    setIsUpdatingReview(true);

    try {
      const reviewData = {
        rating: editReviewRating,
        title: editReviewTitle.trim(),
        comment: editReviewComment.trim(),
      };

      if (editReviewVisitDate) {
        reviewData.visit_date = editReviewVisitDate;
      }
      if (editReviewSpiceLevel) {
        reviewData.spice_level = editReviewSpiceLevel;
      }
      if (editReviewDeliveryTime) {
        reviewData.delivery_time = editReviewDeliveryTime;
      }
      if (editReviewCompanionType) {
        reviewData.companion_type = editReviewCompanionType;
      }
      if (editReviewPhotos.length > 0) {
        reviewData.photos = editReviewPhotos;
      }

      await updateReview(editingReview.id || editingReview.review_id, reviewData);

      setUpdateReviewSuccess(true);
      
      // Refresh reviews after successful update
      try {
        const reviewsData = await getDishReviews(dish.id);
        let reviewsList = [];
        if (typeof reviewsData === 'string') {
          try {
            reviewsList = JSON.parse(reviewsData);
          } catch (e) {
            reviewsList = [];
          }
        } else if (Array.isArray(reviewsData)) {
          reviewsList = reviewsData;
        } else if (reviewsData && Array.isArray(reviewsData.data)) {
          reviewsList = reviewsData.data;
        } else if (reviewsData && Array.isArray(reviewsData.reviews)) {
          reviewsList = reviewsData.reviews;
        }
        setReviews(reviewsList);
      } catch (err) {
        console.error('Error refreshing reviews:', err);
      }
      
      // Close modal after 2 seconds
      setTimeout(() => {
        setEditingReview(null);
        setUpdateReviewSuccess(false);
      }, 2000);
    } catch (error) {
      console.error('Review update error:', error);
      setUpdateReviewError(error?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsUpdatingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review? This action cannot be undone.')) {
      return;
    }

    setDeletingReviewId(reviewId);

    try {
      await deleteReview(reviewId);

      // Refresh reviews after successful deletion
      try {
        const reviewsData = await getDishReviews(dish.id);
        let reviewsList = [];
        if (typeof reviewsData === 'string') {
          try {
            reviewsList = JSON.parse(reviewsData);
          } catch (e) {
            reviewsList = [];
          }
        } else if (Array.isArray(reviewsData)) {
          reviewsList = reviewsData;
        } else if (reviewsData && Array.isArray(reviewsData.data)) {
          reviewsList = reviewsData.data;
        } else if (reviewsData && Array.isArray(reviewsData.reviews)) {
          reviewsList = reviewsData.reviews;
        }
        setReviews(reviewsList);
      } catch (err) {
        console.error('Error refreshing reviews:', err);
      }
    } catch (error) {
      console.error('Review deletion error:', error);
      alert(error?.message || 'Failed to delete review. Please try again.');
    } finally {
      setDeletingReviewId(null);
    }
  };

  const handleWishlist = async () => {
    if (!dish || !dish.id) return;
    
    try {
      setIsAddingFavorite(true);
      
      if (isWishlisted) {
        // Remove from favorites via API
        await removeFavorite(dish.id);
        
        // Successfully removed from favorites
        setIsWishlisted(false);
      } else {
        // Add to favorites via API
        await addFavorite(dish.id);
        
        // Successfully added to favorites
        setIsWishlisted(true);
      }
    } catch (err) {
      console.error('Error updating favorites:', err);
      // Show error but don't update UI state on failure
      alert(`Failed to ${isWishlisted ? 'remove from' : 'add to'} favorites. Please try again.`);
    } finally {
      setIsAddingFavorite(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: dish.name,
        text: `Check out ${dish.name} from ${dish.restaurant}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    // Always show 5 filled stars (as per image design)
    for (let i = 0; i < 5; i++) {
      stars.push(<FontAwesomeIcon key={i} icon={faStar} className="star filled" />);
    }
    return stars;
  };

  return (
    <div className="dish-detail-page">
      {/* Hero Section */}
      <div className="dish-hero-banner">
        <div className="dish-hero-background">
          <img 
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80" 
            alt="Food background"
          />
          <div className="dish-hero-overlay"></div>
        </div>
        <div className="dish-hero-content">
          <div className="dish-hero-text">
            <h1 className="dish-hero-heading">Dish Detail</h1>
            <p className="dish-hero-subtitle">
              Explore our menu and discover your next favorite dish. Have questions? We're here to assist you every step of the way!
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dish-detail-container">
        <div className="dish-detail-content">
          {/* Left Side - Images */}
          <div className="dish-images-section">
            <div className="main-image-container">
              <img src={dish.images[currentImageIndex]} alt={dish.name} className="main-image" />
              <button className="nav-btn prev-btn" onClick={handlePreviousImage}>
                <FontAwesomeIcon icon={faArrowLeft} />
              </button>
              <button className="nav-btn next-btn" onClick={handleNextImage}>
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
            
            <div className="thumbnail-images">
              {dish.images.slice(0, 4).map((image, index) => (
                <div 
                  key={index} 
                  className={`thumbnail ${currentImageIndex === index ? 'active' : ''}`}
                  onClick={() => handleThumbnailClick(index)}
                >
                  <img src={image} alt={`${dish.name} ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Product Info */}
          <div className="dish-info-section">
            <h1 className="dish-name">{dish.name}</h1>
            
            <div className="rating-section">
              <span className="rating-number">{dish.rating}</span>
              <div className="stars">
                {renderStars(dish.rating)}
              </div>
              <span className="rating-text">({dish.reviews.toLocaleString()} reviews)</span>
              <a 
                href="#reviews" 
                className="write-review-link"
                onClick={(e) => {
                  e.preventDefault();
                  setShowReviewModal(true);
                }}
              >
                Write a Review
              </a>
            </div>

            <div className="price-indicator">
              <span className="price-range">$$$$</span>
            </div>

            <div className="calories-section">
              <span className="calories">{dish.calories || 520} kcal</span>
            </div>

            <div className="description">
              <p>{dish.description}</p>
            </div>

            <div className="action-buttons">
              <button 
                className="view-restaurant-btn" 
                onClick={() => {
                  // Find the food item for this dish to get restaurant data
                  const dishesToUseForNav = relatedDishes.length > 0 ? relatedDishes : foodItems;
                  const dishFoodItem = dishesToUseForNav.find(item => 
                    item.title.toLowerCase() === dish.name.toLowerCase() && 
                    item.restaurant === dish.restaurant
                  ) || dishesToUseForNav.find(item => item.restaurant === dish.restaurant);
                  
                  if (dishFoodItem) {
                    const restaurantData = createRestaurantData(dishFoodItem);
                    navigate(`/restaurant/${restaurantData.id}`, { 
                      state: { restaurant: restaurantData } 
                    });
                  } else {
                    // Fallback: use restaurant name to get ID
                    const restaurantId = getRestaurantId(dish.restaurant);
                    const fallbackRestaurantData = {
                      id: restaurantId,
                      name: dish.restaurant,
                      cuisine: dish.cuisine || "International",
                      location: "City Center",
                      rating: dish.rating,
                      reviews: dish.reviews,
                      image: dish.images[0],
                      premium: dish.rating >= 4.5
                    };
                    navigate(`/restaurant/${restaurantId}`, { 
                      state: { restaurant: fallbackRestaurantData } 
                    });
                  }
                }}
              >
                <FontAwesomeIcon icon={faUtensils} />
                View Restaurant
              </button>
              <button 
                className="save-favorites-btn"
                onClick={handleWishlist}
                disabled={isAddingFavorite}
              >
                <FontAwesomeIcon icon={isWishlisted ? faHeart : faHeartRegular} />
                {isAddingFavorite ? 'Adding...' : 'Save To Favorites'}
              </button>
            </div>

            <div className="social-share">
              <span className="social-label">Social Share:</span>
              <div className="social-icons">
                <button className="social-btn facebook">
                  <FontAwesomeIcon icon={faFacebook} />
                </button>
                <button className="social-btn twitter">
                  <FontAwesomeIcon icon={faTwitter} />
                </button>
                <button className="social-btn instagram">
                  <FontAwesomeIcon icon={faInstagram} />
                </button>
              </div>
            </div>

            <div className="dish-tags">
              {dish.tags.map((tag, index) => (
                <span key={index} className="dish-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Available on Restaurants Section */}
      {availableRestaurants.length > 0 && (
        <div className="dish-detail-available-restaurants-section">
          <div className="dish-detail-available-restaurants-container">
            <div className="dish-detail-available-restaurants-header">
              <h2 className="dish-detail-available-restaurants-title">Available on Restaurants</h2>
              <a href="/explore" className="dish-detail-see-all-link">See All Restaurants</a>
            </div>
            <div className="dish-detail-restaurant-cards">
              {availableRestaurants.map((foodItem) => (
                <div key={foodItem.id} className="dish-detail-restaurant-card">
                  <div className="dish-detail-restaurant-logo">
                    <img src={foodItem.image} alt={foodItem.restaurant} />
                  </div>
                  <div className="dish-detail-restaurant-info">
                    <h3 className="dish-detail-restaurant-dish-title">{foodItem.title} @ {foodItem.restaurant}</h3>
                    <p className="dish-detail-restaurant-description">{foodItem.description}</p>
                    <button 
                      className="dish-detail-view-details-btn"
                      onClick={() => {
                        const restaurantData = createRestaurantData(foodItem);
                        navigate(`/restaurant/${restaurantData.id}`, { 
                          state: { restaurant: restaurantData } 
                        });
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Product Information Section */}
      <div className="product-info-section">
        <div className="product-info-container">
          {/* Tabs */}
          <div className="product-tabs">
            <button 
              className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Product Description
            </button>
            <button 
              className={`tab-btn ${activeTab === 'specification' ? 'active' : ''}`}
              onClick={() => setActiveTab('specification')}
            >
              Specification
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              ({dish.reviews > 4 ? 4 : dish.reviews}) Reviews
            </button>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="description-content">
                <p className="product-description">
                  Indulge in the mouthwatering flavors of our {dish.name} — a perfect blend of smokiness, creaminess, and juicy goodness. A tender chicken patty is seasoned with special herbs and spices, grilled to perfection, and topped with our signature creamy, smoky sauce.
                </p>
                
                <h3 className="key-features-title">Key Features</h3>
                <ul className="key-features-list">
                  <li>Made with a juicy, tender chicken patty</li>
                  <li>Served in soft, freshly toasted buns.</li>
                </ul>
              </div>
            )}

            {activeTab === 'specification' && (
              <div className="specification-content">
                <h3>Product Specifications</h3>
                <div className="spec-table">
                  <div className="spec-row">
                    <span className="spec-label">Cuisine Type:</span>
                    <span className="spec-value">Italian</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Preparation Time:</span>
                    <span className="spec-value">25 minutes</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Spice Level:</span>
                    <span className="spec-value">Medium-Hot</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Dietary:</span>
                    <span className="spec-value">Vegetarian</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-content">
                <h3>Customer Reviews</h3>
                {reviewsLoading ? (
                  <div className="dish-loading">Loading reviews...</div>
                ) : reviewsError ? (
                  <div className="dish-error" style={{ color: '#dc2626', padding: '1rem' }}>
                    {reviewsError}
                  </div>
                ) : reviews.length === 0 ? (
                  <div style={{ padding: '1rem', color: '#6b7280', textAlign: 'center' }}>
                    No reviews yet. Be the first to review this dish!
                  </div>
                ) : (
                  <div className="reviews-list">
                    {reviews.map((review, index) => {
                      const rating = review.rating || review.rating_value || 0;
                      const reviewerName = review.reviewer?.name || review.user?.name || review.reviewer_name || review.user_name || 'Anonymous';
                      const reviewTitle = review.title || '';
                      const reviewText = review.comment || review.text || review.review_text || '';
                      const reviewDate = review.created_at || review.date || review.created_date || '';
                      const reviewUserId = review.user_id || review.user?.id || review.reviewer?.id;
                      const currentUserId = sessionStorage.getItem('userId');
                      const isOwnReview = currentUserId && reviewUserId && currentUserId === reviewUserId.toString();
                      
                      // Format date if available
                      let formattedDate = '';
                      if (reviewDate) {
                        try {
                          const date = new Date(reviewDate);
                          formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                        } catch (e) {
                          formattedDate = reviewDate;
                        }
                      }
                      
                      // Create star rating display
                      const stars = '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
                      
                      return (
                        <div key={review.id || review.review_id || index} className="review-item">
                          <div className="review-header">
                            <div>
                              <span className="reviewer-name">{reviewerName}</span>
                              {formattedDate && (
                                <span style={{ fontSize: '0.875rem', color: '#6b7280', marginLeft: '0.5rem' }}>
                                  {formattedDate}
                                </span>
                              )}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <div className="review-rating" title={`${rating} out of 5`}>{stars}</div>
                              {isOwnReview && (
                                <>
                                  <button
                                    onClick={() => handleEditReview(review)}
                                    style={{
                                      background: 'none',
                                      border: '1px solid #d1d5db',
                                      borderRadius: '6px',
                                      padding: '0.375rem 0.75rem',
                                      fontSize: '0.875rem',
                                      color: '#374151',
                                      cursor: 'pointer',
                                      transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                      e.target.style.backgroundColor = '#f3f4f6';
                                      e.target.style.borderColor = '#9ca3af';
                                    }}
                                    onMouseLeave={(e) => {
                                      e.target.style.backgroundColor = 'transparent';
                                      e.target.style.borderColor = '#d1d5db';
                                    }}
                                  >
                                    Edit
                                  </button>
                                  <button
                                    onClick={() => handleDeleteReview(review.id || review.review_id)}
                                    disabled={deletingReviewId === (review.id || review.review_id)}
                                    style={{
                                      background: 'none',
                                      border: '1px solid #dc2626',
                                      borderRadius: '6px',
                                      padding: '0.375rem 0.75rem',
                                      fontSize: '0.875rem',
                                      color: '#dc2626',
                                      cursor: deletingReviewId === (review.id || review.review_id) ? 'not-allowed' : 'pointer',
                                      transition: 'all 0.2s',
                                      opacity: deletingReviewId === (review.id || review.review_id) ? 0.6 : 1
                                    }}
                                    onMouseEnter={(e) => {
                                      if (deletingReviewId !== (review.id || review.review_id)) {
                                        e.target.style.backgroundColor = '#fee2e2';
                                        e.target.style.borderColor = '#b91c1c';
                                      }
                                    }}
                                    onMouseLeave={(e) => {
                                      if (deletingReviewId !== (review.id || review.review_id)) {
                                        e.target.style.backgroundColor = 'transparent';
                                        e.target.style.borderColor = '#dc2626';
                                      }
                                    }}
                                  >
                                    {deletingReviewId === (review.id || review.review_id) ? 'Deleting...' : 'Delete'}
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                          {reviewTitle && (
                            <h4 style={{ margin: '0.5rem 0', fontSize: '1rem', fontWeight: 600, color: '#111827' }}>
                              {reviewTitle}
                            </h4>
                          )}
                          {reviewText && (
                            <p className="review-text">{reviewText}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="review-modal-overlay" onClick={() => setShowReviewModal(false)}>
          <div className="review-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="review-modal-header">
              <h2>Write a Review</h2>
              <button className="review-modal-close" onClick={() => setShowReviewModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmitReview} className="review-modal-form">
              <div className="review-form-group">
                <label>Rating *</label>
                <div className="review-rating-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`review-star ${star <= reviewRating ? 'filled' : ''}`}
                      onClick={() => setReviewRating(star)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="review-form-group">
                <label htmlFor="review-title">Title *</label>
                <input
                  type="text"
                  id="review-title"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Enter review title"
                  required
                />
              </div>

              <div className="review-form-group">
                <label htmlFor="review-comment">Comment *</label>
                <textarea
                  id="review-comment"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Write your review..."
                  rows="4"
                  required
                />
              </div>

              <div className="review-form-group">
                <label htmlFor="review-visit-date">Visit Date</label>
                <input
                  type="date"
                  id="review-visit-date"
                  value={reviewVisitDate}
                  onChange={(e) => setReviewVisitDate(e.target.value)}
                />
              </div>

              <div className="review-form-group">
                <label htmlFor="review-spice-level">Spice Level</label>
                <select
                  id="review-spice-level"
                  value={reviewSpiceLevel}
                  onChange={(e) => setReviewSpiceLevel(e.target.value)}
                >
                  <option value="">Select spice level</option>
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="hot">Hot</option>
                  <option value="very_hot">Very Hot</option>
                </select>
              </div>

              <div className="review-form-group">
                <label htmlFor="review-delivery-time">Delivery Time</label>
                <input
                  type="text"
                  id="review-delivery-time"
                  value={reviewDeliveryTime}
                  onChange={(e) => setReviewDeliveryTime(e.target.value)}
                  placeholder="e.g., 30 minutes"
                />
              </div>

              <div className="review-form-group">
                <label htmlFor="review-companion">Companion Type</label>
                <select
                  id="review-companion"
                  value={reviewCompanionType}
                  onChange={(e) => setReviewCompanionType(e.target.value)}
                >
                  <option value="">Select companion type</option>
                  <option value="solo">Solo</option>
                  <option value="family">Family</option>
                  <option value="friends">Friends</option>
                  <option value="couple">Couple</option>
                  <option value="business">Business</option>
                </select>
              </div>

              {reviewError && (
                <div className="review-error" style={{ color: '#dc2626', marginBottom: '1rem' }}>
                  {reviewError}
                </div>
              )}

              {reviewSuccess && (
                <div className="review-success" style={{ color: '#059669', marginBottom: '1rem' }}>
                  Review submitted successfully!
                </div>
              )}

              <div className="review-modal-actions">
                <button
                  type="button"
                  className="review-cancel-btn"
                  onClick={() => setShowReviewModal(false)}
                  disabled={isSubmittingReview}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="review-submit-btn"
                  disabled={isSubmittingReview}
                >
                  {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Review Modal */}
      {editingReview && (
        <div className="review-modal-overlay" onClick={() => setEditingReview(null)}>
          <div className="review-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="review-modal-header">
              <h2>Edit Review</h2>
              <button className="review-modal-close" onClick={() => setEditingReview(null)}>×</button>
            </div>
            <form onSubmit={handleUpdateReview} className="review-modal-form">
              <div className="review-form-group">
                <label>Rating *</label>
                <div className="review-rating-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`review-star ${star <= editReviewRating ? 'filled' : ''}`}
                      onClick={() => setEditReviewRating(star)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="review-form-group">
                <label htmlFor="edit-review-title">Title *</label>
                <input
                  type="text"
                  id="edit-review-title"
                  value={editReviewTitle}
                  onChange={(e) => setEditReviewTitle(e.target.value)}
                  placeholder="Enter review title"
                  required
                />
              </div>

              <div className="review-form-group">
                <label htmlFor="edit-review-comment">Comment *</label>
                <textarea
                  id="edit-review-comment"
                  value={editReviewComment}
                  onChange={(e) => setEditReviewComment(e.target.value)}
                  placeholder="Write your review..."
                  rows="4"
                  required
                />
              </div>

              <div className="review-form-group">
                <label htmlFor="edit-review-visit-date">Visit Date</label>
                <input
                  type="date"
                  id="edit-review-visit-date"
                  value={editReviewVisitDate}
                  onChange={(e) => setEditReviewVisitDate(e.target.value)}
                />
              </div>

              <div className="review-form-group">
                <label htmlFor="edit-review-spice-level">Spice Level</label>
                <select
                  id="edit-review-spice-level"
                  value={editReviewSpiceLevel}
                  onChange={(e) => setEditReviewSpiceLevel(e.target.value)}
                >
                  <option value="">Select spice level</option>
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="hot">Hot</option>
                  <option value="very_hot">Very Hot</option>
                </select>
              </div>

              <div className="review-form-group">
                <label htmlFor="edit-review-delivery-time">Delivery Time</label>
                <input
                  type="text"
                  id="edit-review-delivery-time"
                  value={editReviewDeliveryTime}
                  onChange={(e) => setEditReviewDeliveryTime(e.target.value)}
                  placeholder="e.g., 30 minutes"
                />
              </div>

              <div className="review-form-group">
                <label htmlFor="edit-review-companion">Companion Type</label>
                <select
                  id="edit-review-companion"
                  value={editReviewCompanionType}
                  onChange={(e) => setEditReviewCompanionType(e.target.value)}
                >
                  <option value="">Select companion type</option>
                  <option value="solo">Solo</option>
                  <option value="family">Family</option>
                  <option value="friends">Friends</option>
                  <option value="couple">Couple</option>
                  <option value="business">Business</option>
                </select>
              </div>

              {updateReviewError && (
                <div className="review-error" style={{ color: '#dc2626', marginBottom: '1rem' }}>
                  {updateReviewError}
                </div>
              )}

              {updateReviewSuccess && (
                <div className="review-success" style={{ color: '#059669', marginBottom: '1rem' }}>
                  Review updated successfully!
                </div>
              )}

              <div className="review-modal-actions">
                <button
                  type="button"
                  className="review-cancel-btn"
                  onClick={() => setEditingReview(null)}
                  disabled={isUpdatingReview}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="review-submit-btn"
                  disabled={isUpdatingReview}
                >
                  {isUpdatingReview ? 'Updating...' : 'Update Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DishDetail;
