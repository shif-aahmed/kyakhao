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

const DishDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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

  // Sample dish data - in real app, this would come from API
  const dishData = {
    1: {
      id: 1,
      name: "Chicken Burger",
      rating: 4.9,
      reviews: 2952,
      price: 18.99,
      calories: 520,
      description: "Juicy chicken patty cooked in smoky, creamy sauce with herbs and spices. Served in soft buns for a bold, tasty bite!",
      images: [
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop"
      ],
      restaurant: "Punjabi Dhaba",
      cuisine: "Indian",
      prepTime: "25 mins",
      tags: ["Spicy", "Non Veg", "Fried", "Mild"],
      restaurants: [
        {
          name: "Zouk",
          logo: "https://via.placeholder.com/80",
          description: "Experience our signature Chicken Burger with a unique blend of spices and creamy sauce."
        },
        {
          name: "Howdy",
          logo: "https://via.placeholder.com/80",
          description: "Classic Chicken Burger served with our special sauce and fresh vegetables."
        },
        {
          name: "McDon",
          logo: "https://via.placeholder.com/80",
          description: "Premium Chicken Burger with crispy patty and our signature toppings."
        }
      ]
    },
    2: {
      id: 2,
      name: "Butter Chicken",
      rating: 4.7,
      reviews: 89,
      price: 18.99,
      calories: 520,
      description: "Creamy tomato-based curry with tender chicken pieces, a North Indian classic that's rich in flavor and perfect with naan bread.",
      images: [
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1565299585323-38174c4a4b0e?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=800&h=600&fit=crop"
      ],
      restaurant: "Punjabi Dhaba",
      cuisine: "Indian",
      prepTime: "30 mins",
      tags: ["Spicy", "Non Veg", "Fried", "Mild"],
      restaurants: [
        {
          name: "Zouk",
          logo: "https://via.placeholder.com/80",
          description: "Experience our signature Butter Chicken with a unique blend of spices."
        },
        {
          name: "Howdy",
          logo: "https://via.placeholder.com/80",
          description: "Classic Butter Chicken served with our special sauce."
        },
        {
          name: "McDon",
          logo: "https://via.placeholder.com/80",
          description: "Premium Butter Chicken with authentic flavors."
        }
      ]
    },
    3: {
      id: 3,
      name: "Margherita Pizza",
      rating: 4.5,
      reviews: 156,
      price: 14.50,
      calories: 420,
      description: "Classic Italian pizza with fresh mozzarella, tomato sauce, and basil. Simple yet delicious, made with authentic ingredients.",
      images: [
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1565299585323-38174c4a4b0e?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop"
      ],
      restaurant: "Pizzeria Roma",
      cuisine: "Italian",
      prepTime: "20 mins",
      tags: ["Vegetarian", "Classic", "Fresh"],
      restaurants: [
        {
          name: "Zouk",
          logo: "https://via.placeholder.com/80",
          description: "Experience our signature Margherita Pizza with fresh ingredients."
        },
        {
          name: "Howdy",
          logo: "https://via.placeholder.com/80",
          description: "Classic Margherita Pizza served with our special sauce."
        },
        {
          name: "McDon",
          logo: "https://via.placeholder.com/80",
          description: "Premium Margherita Pizza with authentic flavors."
        }
      ]
    }
  };

  const dish = dishData[id];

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
  }, [id]);

  if (!dish) {
    return (
      <div className="dish-not-found">
        <h2>Dish not found</h2>
        <p>Dish ID: {id}</p>
        <button onClick={() => navigate('/')}>Go back to home</button>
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

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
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
              >
                <FontAwesomeIcon icon={isWishlisted ? faHeart : faHeartRegular} />
                Save To Favorites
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
