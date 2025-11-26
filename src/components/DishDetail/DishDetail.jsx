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
import './DishDetail.css';

// Determine API base URL
const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_BASE_URL) ||
  (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.API_BASE_URL) ||
  'http://localhost:5000';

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

  // Food items from Explore page - in real app, this would come from API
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

  // Fetch dish details from API
  useEffect(() => {
    const fetchDish = async () => {
      if (!id) return;
      
      try {
        setDishLoading(true);
        setDishError(null);
        
        const response = await fetch(`${API_BASE_URL}/api/v1/dishes/${id}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch dish: ${response.statusText}`);
        }
        
        const data = await response.json();
        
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
      cuisine: dish.cuisine || "International",
      location: "City Center",
      rating: foodItem.rating,
      reviews: foodItem.reviews,
      image: foodItem.image,
      premium: foodItem.rating >= 4.5
    };
  };

  // Find food items that match the current dish name
  // Always show exactly 3 restaurant cards
  let availableRestaurants = foodItems.filter(item => 
    item.title.toLowerCase() === dish.name.toLowerCase()
  );
  
  // If no exact matches, show items from the same restaurant
  if (availableRestaurants.length === 0) {
    availableRestaurants = foodItems.filter(item => 
      item.restaurant.toLowerCase() === dish.restaurant.toLowerCase()
    );
  }
  
  // If still no matches, show first 3 items as fallback
  if (availableRestaurants.length === 0) {
    availableRestaurants = foodItems.slice(0, 3);
  }
  
  // Always show exactly 3 restaurants (duplicate if needed, or take first 3)
  if (availableRestaurants.length < 3) {
    // If we have less than 3, duplicate the last one or add from general list
    while (availableRestaurants.length < 3 && foodItems.length > 0) {
      const additionalItem = foodItems.find(item => 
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
    const checkFavorite = async () => {
      if (!dish || !dish.id) return;
      
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/favorites/check/${dish.id}`);
        
        if (!response.ok) {
          // If check fails, assume not in favorites
          setIsWishlisted(false);
          return;
        }
        
        const data = await response.json();
        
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

    checkFavorite();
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

  const handleWishlist = async () => {
    if (!dish || !dish.id) return;
    
    try {
      setIsAddingFavorite(true);
      
      if (isWishlisted) {
        // Remove from favorites via API
        const response = await fetch(`${API_BASE_URL}/api/v1/favorites/${dish.id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          }
        });
        
        if (!response.ok) {
          throw new Error(`Failed to remove favorite: ${response.statusText}`);
        }
        
        // Successfully removed from favorites
        setIsWishlisted(false);
      } else {
        // Add to favorites via API
        const response = await fetch(`${API_BASE_URL}/api/v1/favorites/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            dish_id: dish.id
          })
        });
        
        if (!response.ok) {
          throw new Error(`Failed to add favorite: ${response.statusText}`);
        }
        
        const data = await response.json();
        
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
              <a href="#reviews" className="write-review-link">Write a Review</a>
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
                  const dishFoodItem = foodItems.find(item => 
                    item.title.toLowerCase() === dish.name.toLowerCase() && 
                    item.restaurant === dish.restaurant
                  ) || foodItems.find(item => item.restaurant === dish.restaurant);
                  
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
                <div className="reviews-list">
                  <div className="review-item">
                    <div className="review-header">
                      <span className="reviewer-name">Sarah M.</span>
                      <div className="review-rating">★★★★★</div>
                    </div>
                    <p className="review-text">Absolutely delicious! The perfect balance of spice and creaminess.</p>
                  </div>
                  <div className="review-item">
                    <div className="review-header">
                      <span className="reviewer-name">John D.</span>
                      <div className="review-rating">★★★★☆</div>
                    </div>
                    <p className="review-text">Great flavor, though a bit too spicy for my taste. Still very good!</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetail;
