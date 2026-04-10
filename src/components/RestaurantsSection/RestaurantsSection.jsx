import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import SidebarReserveTable from '../SidebarReserveTable/SidebarReserveTable';
import './RestaurantsSection.css';

const RestaurantsSection = () => {
  const trendingRef = useRef(null);
  const newRef = useRef(null);
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const trendingRestaurants = [
    {
      id: 1,
      name: 'Italian Delight',
      cuisine: 'Italian',
      location: 'New York',
      rating: 4.7,
      reviews: 320,
      price: '$20-40',
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop',
      badges: ['Premium'],
      tags: ['Pasta', 'Pizza']
    },
    {
      id: 2,
      name: 'Sushi World',
      cuisine: 'Japanese',
      location: 'Tokyo',
      rating: 4.8,
      reviews: 410,
      price: '$25-50',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop',
      badges: [],
      tags: ['Sushi', 'Seafood']
    },
    {
      id: 3,
      name: 'Burger House',
      cuisine: 'American',
      location: 'Chicago',
      rating: 4.5,
      reviews: 280,
      price: '$10-20',
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=300&h=200&fit=crop',
      badges: [],
      tags: ['Burgers']
    }
  ];

  const newRestaurants = [
    {
      id: 4,
      name: 'Spice Garden',
      cuisine: 'Indian',
      location: 'Delhi',
      rating: 4.6,
      reviews: 150,
      price: '$15-30',
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=200&fit=crop',
      badges: ['New'],
      tags: ['Curry', 'Spicy']
    },
    {
      id: 5,
      name: 'Taco Fiesta',
      cuisine: 'Mexican',
      location: 'Mexico City',
      rating: 4.4,
      reviews: 200,
      price: '$10-25',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop',
      badges: [],
      tags: ['Tacos']
    },
    {
      id: 6,
      name: 'Green Bowl',
      cuisine: 'Healthy',
      location: 'Los Angeles',
      rating: 4.3,
      reviews: 90,
      price: '$12-22',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop',
      badges: [],
      tags: ['Salads']
    }
  ];

  const handleReserveClick = (restaurant, event) => {
    event.preventDefault();
    event.stopPropagation();
    setSelectedRestaurant(restaurant);
    setSidebarOpen(true);
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
    setSelectedRestaurant(null);
  };

  const RestaurantCard = ({ restaurant }) => (
    <div className="restaurant-card">
      <div className="restaurant-image">
        <img src={restaurant.image} alt={restaurant.name} />
        {restaurant.badges && Array.isArray(restaurant.badges) && restaurant.badges.map((badge, index) => (
          <div key={index} className={`badge ${badge.toLowerCase().replace(' ', '-')}`}>
            {badge}
          </div>
        ))}
      </div>
      <div className="restaurant-info">
        <h3 className="restaurant-name">{restaurant.name}</h3>
        <p className="restaurant-details">{restaurant.cuisine} • {restaurant.location}</p>
        <div className="restaurant-rating">
          <FontAwesomeIcon icon={faStar} className="star-icon" />
          <span className="rating-res">{restaurant.rating}</span>
          <span className="reviews">({restaurant.reviews} reviews)</span>
        </div>
        <p className="price-range">{restaurant.price}</p>
        {restaurant.tags && Array.isArray(restaurant.tags) && restaurant.tags.length > 0 && (
          <div className="restaurant-tags">
            {restaurant.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        )}
        <div className="restaurant-actions">
          <button 
            className="view-details-btn"
            onClick={() => navigate(`/restaurant/${restaurant.id}`)}
          >
            Details
          </button>
          <button 
            className="reserve-btn"
            onClick={(e) => handleReserveClick(restaurant, e)}
            type="button"
          >
            Reserve
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="restaurants-section">
      <div className="container">

        {trendingRestaurants.length > 0 && (
          <div className="restaurants-category">
            <h2 className="category-title">Top Trending Restaurants</h2>
            <div className="restaurants-slider" ref={trendingRef}>
              {trendingRestaurants.map(restaurant => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          </div>
        )}

        {newRestaurants.length > 0 && (
          <div className="restaurants-category">
            <h2 className="category-title">New & Noteworthy</h2>
            <div className="restaurants-slider" ref={newRef}>
              {newRestaurants.map(restaurant => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          </div>
        )}

        {trendingRestaurants.length === 0 && newRestaurants.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>No restaurants available at the moment.</p>
          </div>
        )}

      </div>

      <SidebarReserveTable 
        isOpen={sidebarOpen}
        onClose={handleCloseSidebar}
        restaurant={selectedRestaurant}
      />
    </div>
  );
};

export default RestaurantsSection;