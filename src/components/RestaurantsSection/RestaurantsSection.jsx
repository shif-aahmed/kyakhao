import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { listRestaurants } from '../../api';
import SidebarReserveTable from '../SidebarReserveTable/SidebarReserveTable';
import './RestaurantsSection.css';

const RestaurantsSection = () => {
  const trendingRef = useRef(null);
  const newRef = useRef(null);
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [trendingRestaurants, setTrendingRestaurants] = useState([]);
  const [newRestaurants, setNewRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch restaurants from API
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        
        // Fetch trending restaurants (sorted by rating)
        const trendingData = await listRestaurants({ 
          limit: 20, 
          offset: 0, 
          sort: '-rating' 
        });
        
        // Fetch new restaurants (sorted by newest)
        const newData = await listRestaurants({ 
          limit: 20, 
          offset: 0, 
          sort: '-id' 
        });
        
        // Helper function to map API response
        const mapRestaurant = (restaurant) => ({
          id: restaurant.id,
          name: restaurant.name || 'Unknown Restaurant',
          cuisine: restaurant.cuisine?.name || restaurant.cuisine_name || restaurant.cuisine || 'Unknown',
          location: restaurant.city || restaurant.address || restaurant.location || 'Unknown',
          rating: restaurant.rating || restaurant.average_rating || 0,
          reviews: restaurant.review_count || restaurant.reviews || 0,
          price: restaurant.price_range || restaurant.price || '$15-25',
          image: restaurant.image || restaurant.image_url || 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop',
          badges: restaurant.badges || (restaurant.is_premium ? ['Premium'] : []),
          tags: restaurant.tags || []
        });
        
        // Handle different response formats
        const extractRestaurants = (data) => {
          if (Array.isArray(data)) return data;
          if (data?.items && Array.isArray(data.items)) return data.items;
          if (data?.restaurants && Array.isArray(data.restaurants)) return data.restaurants;
          if (data?.data && Array.isArray(data.data)) return data.data;
          return [];
        };
        
        const trendingList = extractRestaurants(trendingData).map(mapRestaurant);
        const newList = extractRestaurants(newData).map(mapRestaurant);
        
        setTrendingRestaurants(trendingList.slice(0, 8)); // Limit to 8 for display
        setNewRestaurants(newList.slice(0, 8)); // Limit to 8 for display
      } catch (err) {
        console.error('Error fetching restaurants:', err);
        // Fallback to empty arrays on error
        setTrendingRestaurants([]);
        setNewRestaurants([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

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

  if (loading) {
    return (
      <div className="restaurants-section">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>Loading restaurants...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="restaurants-section">
      <div className="container">
        {/* Top Trending Restaurants */}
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

        {/* New & Noteworthy */}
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

        {/* Show message if no restaurants */}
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