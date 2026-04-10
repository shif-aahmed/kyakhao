import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faStar, faTimes, faPhone, faClock, faUtensils, faFilter, faChevronRight } from '@fortawesome/free-solid-svg-icons';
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
  const [error] = useState(null);

  const staticRestaurants = [
    {
      id: 1,
      name: "Fusion Bistro",
      cuisine: "Modern Fusion",
      location: "Downtown Arts District",
      rating: 5,
      averagePrice: 18,
      spiceLevel: 2,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80",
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
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=500&q=80",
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
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=500&q=80",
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

  // Simulated loading instead of API
  useEffect(() => {
    setLoading(true);

    setTimeout(() => {
      setRestaurants(staticRestaurants);
      setLoading(false);
    }, 500);

  }, []);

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

  const filteredRestaurants = restaurants.filter((restaurant) => {

    if (selectedCuisine && restaurant.cuisine !== selectedCuisine) {
      return false;
    }

    if (restaurant.averagePrice < priceRange[0] || restaurant.averagePrice > priceRange[1]) {
      return false;
    }

    if (restaurant.spiceLevel < spiceLevel[0] || restaurant.spiceLevel > spiceLevel[1]) {
      return false;
    }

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

      {/* Filters */}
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

        <button className="clear-filters-btn" onClick={handleClearFilters}>
          Clear Filters
        </button>
      </div>

      {/* Restaurant Cards */}
      <div className="restaurants-grid">

        {loading && (
          <div style={{ textAlign: 'center', padding: '2rem', gridColumn: '1 / -1' }}>
            <p>Loading restaurants...</p>
          </div>
        )}

        {!loading && filteredRestaurants.map((restaurant) => (
          <div key={restaurant.id} className="restaurant-card">

            <div className="restaurant-image">
              <img src={restaurant.image} alt={restaurant.name} />
            </div>

            <div className="restaurant-info">
              <h3 className="restaurant-name">{restaurant.name}</h3>
              <p className="restaurant-cuisine">{restaurant.cuisine}</p>

              <div className="restaurant-location">
                <FontAwesomeIcon icon={faMapMarkerAlt} />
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
        ))}

      </div>

      {/* Menu Modal */}
      {selectedRestaurant && (
        <div className="menu-modal-overlay" onClick={closeModal}>
          <div className="menu-modal" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h3>{selectedRestaurant.name} Menu</h3>
              <button onClick={closeModal}>
                <FontAwesomeIcon icon={faTimes}/>
              </button>
            </div>

            <div className="menu-items">
              {selectedRestaurant.menu.map((item, index) => (
                <div key={index} className="menu-item">
                  <div>
                    <h5>{item.name}</h5>
                    <p>{item.description}</p>
                  </div>
                  <span>{item.price}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

      <SidebarReserveTable
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        restaurant={sidebarRestaurant}
      />

    </div>
  );
};

export default NewInTown;