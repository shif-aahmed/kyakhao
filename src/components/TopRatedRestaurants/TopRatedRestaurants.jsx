import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { getTopRatedRestaurants, getNearbyRestaurants } from '../../api';
import SidebarReserveTable from '../SidebarReserveTable/SidebarReserveTable';
import './TopRatedRestaurants.css';

const TopRatedRestaurants = () => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  // Fetch nearby restaurants from API (or top-rated as fallback)
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Try to get user's location for nearby restaurants
        let data;
        try {
          const position = await new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
              reject(new Error('Geolocation not supported'));
              return;
            }
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
          });
          
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;
          
          // Fetch nearby restaurants
          data = await getNearbyRestaurants(latitude, longitude, { limit: 12, radius_km: 10 });
        } catch (geoError) {
          // Fallback to top-rated if geolocation fails
          console.log('Geolocation not available, using top-rated restaurants:', geoError);
        data = await getTopRatedRestaurants({ limit: 12, sort: '-rating' });
        }
        
        // Handle different response formats
        let restaurantsData = [];
        
        if (Array.isArray(data)) {
          restaurantsData = data;
        } else if (data && Array.isArray(data.items)) {
          restaurantsData = data.items;
        } else if (data && Array.isArray(data.restaurants)) {
          restaurantsData = data.restaurants;
        } else if (data && data.data && Array.isArray(data.data)) {
          restaurantsData = data.data;
        }
        
        // Map API response to component format
        const mappedRestaurants = restaurantsData.map(restaurant => ({
          id: restaurant.id,
          name: restaurant.name || 'Unknown Restaurant',
          cuisine: restaurant.cuisine?.name || restaurant.cuisine_name || restaurant.cuisine || 'Unknown',
          location: restaurant.city || restaurant.address || restaurant.location || 'Unknown',
          rating: restaurant.rating || restaurant.average_rating || 0,
          reviews: restaurant.review_count || restaurant.reviews || 0,
          price: restaurant.price_range || restaurant.price || '$15-25',
          image: restaurant.image || restaurant.image_url || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
          badges: restaurant.badges || (restaurant.is_premium ? ['Premium'] : []),
          tags: restaurant.tags || []
        }));
        
        setRestaurants(mappedRestaurants);
      } catch (err) {
        console.error('Error fetching restaurants:', err);
        setError(err.message || 'Failed to load restaurants');
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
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
