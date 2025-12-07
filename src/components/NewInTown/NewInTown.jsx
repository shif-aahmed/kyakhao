import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faStar, faTimes, faPhone, faClock, faUtensils, faFilter, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { listRestaurants } from '../../api';
import SidebarReserveTable from '../SidebarReserveTable/SidebarReserveTable';
import './NewInTown.css';

const NewInTown = () => {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sidebarRestaurant, setSidebarRestaurant] = useState(null);
  const [activeTab, setActiveTab] = useState('New in Town');
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [priceRange, setPriceRange] = useState([10, 80]);
  const [spiceLevel, setSpiceLevel] = useState([1, 4]);
  const [rating, setRating] = useState([1, 5]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch restaurants from API
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await listRestaurants({ limit: 50, offset: 0, sort: '-id' });
        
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
        const mappedRestaurants = restaurantsData.map((restaurant) => ({
          id: restaurant.id,
          name: restaurant.name || 'Unknown Restaurant',
          cuisine: restaurant.cuisine?.name || restaurant.cuisine_name || restaurant.cuisine || 'Unknown',
          location: restaurant.city || restaurant.address || restaurant.location || 'Unknown',
          rating: restaurant.rating || restaurant.average_rating || 0,
          averagePrice: restaurant.average_price || restaurant.price_range || 15,
          spiceLevel: restaurant.spice_level || 2,
          image: restaurant.image || restaurant.image_url || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80',
          phone: restaurant.phone || restaurant.phone_number || '+1 (555) 123-4567',
          hours: restaurant.hours || restaurant.opening_hours || 'Mon-Sun: 11:00 AM - 10:00 PM',
          description: restaurant.description || restaurant.about || 'Experience authentic cuisine at this restaurant.',
          menu: restaurant.menu || []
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

  const staticRestaurants = [
    {
      id: 1,
      name: "Fusion Bistro",
      cuisine: "Modern Fusion",
      location: "Downtown Arts District",
      rating: 5,
      averagePrice: 18,
      spiceLevel: 2,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      phone: "+1 (555) 123-4567",
      hours: "Mon-Sun: 11:00 AM - 10:00 PM",
      description: "Experience the perfect blend of Asian and Western flavors in our modern fusion dishes.",
      menu: [
        { name: "Truffle Ramen", price: "$18", description: "Rich tonkotsu broth with truffle oil" },
        { name: "Korean BBQ Tacos", price: "$16", description: "Marinated beef with kimchi slaw" },
        { name: "Miso Glazed Salmon", price: "$24", description: "Fresh salmon with miso glaze and vegetables" },
        { name: "Duck Confit Bao", price: "$14", description: "Slow-cooked duck in steamed bao bun" }
      ]
    },
    {
      id: 2,
      name: "Mama Mia Pasta",
      cuisine: "Italian",
      location: "Historic Old Town",
      rating: 5,
      averagePrice: 18,
      spiceLevel: 1,
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      phone: "+1 (555) 234-5678",
      hours: "Mon-Sun: 5:00 PM - 11:00 PM",
      description: "Authentic Italian cuisine made with traditional recipes and fresh ingredients.",
      menu: [
        { name: "Spaghetti Carbonara", price: "$19", description: "Classic Roman pasta with eggs and pancetta" },
        { name: "Margherita Pizza", price: "$16", description: "Fresh mozzarella, tomato, and basil" },
        { name: "Osso Buco", price: "$28", description: "Braised veal shanks with risotto" },
        { name: "Tiramisu", price: "$8", description: "Traditional Italian dessert" }
      ]
    },
    {
      id: 3,
      name: "El Fuego Taqueria",
      cuisine: "Mexican",
      location: "Southside Market",
      rating: 4,
      averagePrice: 12,
      spiceLevel: 4,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      phone: "+1 (555) 345-6789",
      hours: "Mon-Sun: 10:00 AM - 12:00 AM",
      description: "Authentic Mexican street food with bold flavors and fresh ingredients.",
      menu: [
        { name: "Carnitas Tacos", price: "$12", description: "Slow-cooked pork with onions and cilantro" },
        { name: "Chicken Quesadilla", price: "$14", description: "Grilled chicken with cheese and peppers" },
        { name: "Beef Burrito", price: "$16", description: "Large burrito with rice, beans, and beef" },
        { name: "Churros", price: "$6", description: "Fried dough with cinnamon sugar" }
      ]
    },
    {
      id: 4,
      name: "Fusion Bistro",
      cuisine: "Modern Fusion",
      location: "Downtown Arts District",
      rating: 5,
      averagePrice: 18,
      spiceLevel: 2,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      phone: "+1 (555) 123-4567",
      hours: "Mon-Sun: 11:00 AM - 10:00 PM",
      description: "Experience the perfect blend of Asian and Western flavors in our modern fusion dishes.",
      menu: [
        { name: "Truffle Ramen", price: "$18", description: "Rich tonkotsu broth with truffle oil" },
        { name: "Korean BBQ Tacos", price: "$16", description: "Marinated beef with kimchi slaw" },
        { name: "Miso Glazed Salmon", price: "$24", description: "Fresh salmon with miso glaze and vegetables" },
        { name: "Duck Confit Bao", price: "$14", description: "Slow-cooked duck in steamed bao bun" }
      ]
    },
    {
      id: 5,
      name: "Mama Mia Pasta",
      cuisine: "Italian",
      location: "Historic Old Town",
      rating: 5,
      averagePrice: 18,
      spiceLevel: 1,
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      phone: "+1 (555) 234-5678",
      hours: "Mon-Sun: 5:00 PM - 11:00 PM",
      description: "Authentic Italian cuisine made with traditional recipes and fresh ingredients.",
      menu: [
        { name: "Spaghetti Carbonara", price: "$19", description: "Classic Roman pasta with eggs and pancetta" },
        { name: "Margherita Pizza", price: "$16", description: "Fresh mozzarella, tomato, and basil" },
        { name: "Osso Buco", price: "$28", description: "Braised veal shanks with risotto" },
        { name: "Tiramisu", price: "$8", description: "Traditional Italian dessert" }
      ]
    },
    {
      id: 6,
      name: "El Fuego Taqueria",
      cuisine: "Mexican",
      location: "Southside Market",
      rating: 4,
      averagePrice: 12,
      spiceLevel: 4,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      phone: "+1 (555) 345-6789",
      hours: "Mon-Sun: 10:00 AM - 12:00 AM",
      description: "Authentic Mexican street food with bold flavors and fresh ingredients.",
      menu: [
        { name: "Carnitas Tacos", price: "$12", description: "Slow-cooked pork with onions and cilantro" },
        { name: "Chicken Quesadilla", price: "$14", description: "Grilled chicken with cheese and peppers" },
        { name: "Beef Burrito", price: "$16", description: "Large burrito with rice, beans, and beef" },
        { name: "Churros", price: "$6", description: "Fried dough with cinnamon sugar" }
      ]
    }
  ];

  const handleViewMenu = (restaurant) => {
    setSelectedRestaurant(restaurant);
  };

  const handleReserveTable = (restaurant) => {
    setSidebarRestaurant(restaurant);
    setIsSidebarOpen(true);
  };

  const closeModal = () => {
    setSelectedRestaurant(null);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FontAwesomeIcon
        key={index}
        icon={faStar}
        className={`star ${index < rating ? 'filled' : 'empty'}`}
      />
    ));
  };

  const handleClearFilters = () => {
    setSelectedCuisine('');
    setPriceRange([10, 80]);
    setSpiceLevel([1, 4]);
    setRating([1, 5]);
  };

  // Filter restaurants based on selected criteria
  const filteredRestaurants = (restaurants.length > 0 ? restaurants : staticRestaurants).filter((restaurant) => {
    // Filter by cuisine
    if (selectedCuisine && restaurant.cuisine !== selectedCuisine) {
      return false;
    }

    // Filter by price range
    if (restaurant.averagePrice < priceRange[0] || restaurant.averagePrice > priceRange[1]) {
      return false;
    }

    // Filter by spice level
    if (restaurant.spiceLevel < spiceLevel[0] || restaurant.spiceLevel > spiceLevel[1]) {
      return false;
    }

    // Filter by rating
    if (restaurant.rating < rating[0] || restaurant.rating > rating[1]) {
      return false;
    }

    return true;
  });

  return (
    <div className="new-in-town-container">
      {/* Top Navigation Tabs */}
      <div className="trending-nav-tabs">
        <button 
          className={`trending-nav-tab ${activeTab === 'New in Town' ? 'active' : ''}`}
          onClick={() => setActiveTab('New in Town')}
        >
          New in Town
        </button>
        <button 
          className={`trending-nav-tab ${activeTab === 'Trending Dishes' ? 'active' : ''}`}
          onClick={() => setActiveTab('Trending Dishes')}
        >
          Trending Dishes
        </button>
        <button 
          className={`trending-nav-tab ${activeTab === 'Underrated Picks' ? 'active' : ''}`}
          onClick={() => setActiveTab('Underrated Picks')}
        >
          Underrated Picks
        </button>
        <button className="trending-filter-btn">
          <FontAwesomeIcon icon={faFilter} />
          Filter
        </button>
      </div>

      {/* Filter Section */}
      <div className="trending-filters-section">
        <div className="filter-item">
          <label>Cuisine</label>
          <select 
            className="filter-select"
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
          >
            <option value="">All Cuisines</option>
            <option value="Modern Fusion">Modern Fusion</option>
            <option value="Italian">Italian</option>
            <option value="Mexican">Mexican</option>
          </select>
        </div>
        <div className="filter-item">
          <label>Price Range: ${priceRange[0]}-${priceRange[1]}</label>
          <input 
            type="range" 
            min="10" 
            max="80" 
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="filter-slider"
          />
        </div>
        <div className="filter-item">
          <label>Spice Level: {spiceLevel[0]}-{spiceLevel[1]}</label>
          <input 
            type="range" 
            min="1" 
            max="4" 
            value={spiceLevel[1]}
            onChange={(e) => setSpiceLevel([spiceLevel[0], parseInt(e.target.value)])}
            className="filter-slider"
          />
        </div>
        <div className="filter-item">
          <label>Rating: {rating[0]} - {rating[1]} Stars</label>
          <input 
            type="range" 
            min="1" 
            max="5" 
            value={rating[1]}
            onChange={(e) => setRating([rating[0], parseInt(e.target.value)])}
            className="filter-slider"
          />
        </div>
        <button className="clear-filters-btn" onClick={handleClearFilters}>
          Clear Filters
        </button>
      </div>

      <div className="new-in-town-content">
        {/* Header Section */}
        <div className="new-in-town-header">
          <div className="header-text">
            <h2 className="new-in-town-title">New in Town</h2>
            <p className="new-in-town-subtitle">
              Be the first to explore the hottest new restaurants and cafes making waves.
            </p>
          </div>
          <button className="header-arrow-btn">
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>

        {/* Restaurant Cards */}
        <div className="restaurants-grid">
          {loading && (
            <div style={{ textAlign: 'center', padding: '2rem', gridColumn: '1 / -1' }}>
              <p>Loading restaurants...</p>
            </div>
          )}
          {error && (
            <div style={{ textAlign: 'center', padding: '2rem', gridColumn: '1 / -1', color: 'red' }}>
              <p>Error: {error}</p>
            </div>
          )}
          {!loading && !error && filteredRestaurants.length > 0 ? (
            filteredRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="restaurant-card">
                <div className="restaurant-image">
                  <img src={restaurant.image} alt={restaurant.name} />
                </div>
                
                <div className="restaurant-info">
                  <h3 className="restaurant-name">{restaurant.name}</h3>
                  <p className="restaurant-cuisine">{restaurant.cuisine}</p>
                  
                  <div className="restaurant-location">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="location-icon" />
                    <span>{restaurant.location}</span>
                  </div>
                  
                  <div className="restaurant-rating">
                    {renderStars(restaurant.rating)}
                  </div>
                  
                  <div className="restaurant-actions">
                    <button className="view-menu-btn" onClick={() => handleViewMenu(restaurant)}>View Menu</button>
                    <button className="reserve-table-btn" onClick={() => handleReserveTable(restaurant)}>Reserve Table</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results-message">
              <p>No restaurants found matching your filters. Try adjusting your search criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Menu Modal */}
      {selectedRestaurant && (
        <div className="menu-modal-overlay" onClick={closeModal}>
          <div className="menu-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{selectedRestaurant.name} Menu</h3>
              <button className="close-btn" onClick={closeModal}>
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            
            <div className="modal-content">
              <div className="restaurant-info-section">
                <div className="restaurant-image-large">
                  <img src={selectedRestaurant.image} alt={selectedRestaurant.name} />
                </div>
                
                <div className="restaurant-details">
                  <h4 className="restaurant-name-large">{selectedRestaurant.name}</h4>
                  <p className="restaurant-cuisine-large">{selectedRestaurant.cuisine}</p>
                  <p className="restaurant-description">{selectedRestaurant.description}</p>
                  
                  <div className="restaurant-info-grid">
                    <div className="info-item">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="info-icon" />
                      <span>{selectedRestaurant.location}</span>
                    </div>
                    <div className="info-item">
                      <FontAwesomeIcon icon={faPhone} className="info-icon" />
                      <span>{selectedRestaurant.phone}</span>
                    </div>
                    <div className="info-item">
                      <FontAwesomeIcon icon={faClock} className="info-icon" />
                      <span>{selectedRestaurant.hours}</span>
                    </div>
                    <div className="info-item">
                      <FontAwesomeIcon icon={faStar} className="info-icon" />
                      <span>{selectedRestaurant.rating} Stars</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="menu-section">
                <h4 className="menu-title">
                  <FontAwesomeIcon icon={faUtensils} className="menu-icon" />
                  Menu Items
                </h4>
                <div className="menu-items">
                  {selectedRestaurant.menu.map((item, index) => (
                    <div key={index} className="menu-item">
                      <div className="menu-item-info">
                        <h5 className="menu-item-name">{item.name}</h5>
                        <p className="menu-item-description">{item.description}</p>
                      </div>
                      <div className="menu-item-price">{item.price}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Sidebar Reserve Table */}
      <SidebarReserveTable
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        restaurant={sidebarRestaurant}
      />
    </div>
  );
};

export default NewInTown;
