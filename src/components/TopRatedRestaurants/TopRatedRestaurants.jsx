import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import SidebarReserveTable from '../SidebarReserveTable/SidebarReserveTable';
import './TopRatedRestaurants.css';

const TopRatedRestaurants = () => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  // Mock data instead of API
  useEffect(() => {
    const mockRestaurants = [
      {
        id: 1,
        name: "Italian Delight",
        cuisine: "Italian",
        location: "New York",
        rating: 4.7,
        reviews: 240,
        price: "$20-30",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
        badges: ["Premium"],
        tags: ["Pasta", "Wine"]
      },
      {
        id: 2,
        name: "Sushi Master",
        cuisine: "Japanese",
        location: "Tokyo Street",
        rating: 4.8,
        reviews: 310,
        price: "$25-40",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop",
        badges: [],
        tags: ["Sushi", "Seafood"]
      },
      {
        id: 3,
        name: "Burger House",
        cuisine: "American",
        location: "Los Angeles",
        rating: 4.5,
        reviews: 180,
        price: "$10-20",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop",
        badges: [],
        tags: ["Burgers", "Fast Food"]
      },
      {
        id: 4,
        name: "Spice Garden",
        cuisine: "Indian",
        location: "Delhi",
        rating: 4.6,
        reviews: 210,
        price: "$15-25",
        image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=300&fit=crop",
        badges: ["Popular"],
        tags: ["Curry", "Spicy"]
      }
    ];

    try {
      setLoading(true);
      setRestaurants(mockRestaurants);
    } catch (err) {
      setError("Failed to load restaurants");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [sidebarOpen]);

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

  if (loading) {
    return (
      <section className="top-rated-restaurants">
        <div className="container">
          <div className="top-rated-header">
            <h2 className="top-rated-title">Top-Rated Restaurants Near You</h2>
          </div>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>Loading top-rated restaurants...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="top-rated-restaurants">
        <div className="container">
          <div className="top-rated-header">
            <h2 className="top-rated-title">Top-Rated Restaurants Near You</h2>
          </div>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>Error: {error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="top-rated-restaurants">
      <div className="container">
        <div className="top-rated-header">
          <h2 className="top-rated-title">Top-Rated Restaurants Near You</h2>
          <a
            href="/"
            className="see-all-link"
            onClick={(e) => {
              e.preventDefault();
              navigate('/', { state: { goToTab: 'Restaurants' } });
            }}
          >
            See All Restaurants
          </a>
        </div>
        
        {restaurants.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>No top-rated restaurants available.</p>
          </div>
        ) : (
          <div className="restaurants-slider">
            {restaurants.map((restaurant) => (
              <div key={restaurant.id} className="restaurant-card">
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
            ))}
          </div>
        )}
      </div>

      <SidebarReserveTable
        isOpen={sidebarOpen}
        onClose={handleCloseSidebar}
        restaurant={selectedRestaurant}
      />
    </section>
  );
};

export default TopRatedRestaurants;