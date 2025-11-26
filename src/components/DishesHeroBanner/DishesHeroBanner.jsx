import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSearch, 
  faUtensils, 
  faMapMarkerAlt, 
  faStore, 
  faTag, 
  faRobot,
  faSearch as faSearchIcon
} from '@fortawesome/free-solid-svg-icons';
import { globalSearch } from '../../api';
import './DishesHeroBanner.css';

const DishesHeroBanner = ({ activeTab, setActiveTab }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { name: 'Search All', icon: faSearch },
    { name: 'Dishes', icon: faUtensils },
    { name: 'Things to Do', icon: faMapMarkerAlt },
    { name: 'Restaurants', icon: faStore },
    { name: 'Deals', icon: faTag },
    { name: 'AI Picks', icon: faRobot }
  ];

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchQuery || searchQuery.trim().length < 2) {
      return;
    }

    setIsSearching(true);
    
    try {
      const results = await globalSearch(searchQuery.trim(), 50);
      
      // Navigate to a search results page or handle results
      sessionStorage.setItem('searchQuery', searchQuery.trim());
      sessionStorage.setItem('searchResults', JSON.stringify(results));
      
      // Navigate to search results or update the current view
      navigate('/search', { state: { query: searchQuery.trim(), results } });
    } catch (error) {
      console.error('Search error:', error);
      // Handle error - could show a toast or error message
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  return (
    <div className="dishes-hero-banner">
      {/* Background Image */}
      <div className="dishes-hero-background">
        <img 
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80" 
          alt="Food background"
        />
        {/* Light overlay */}
        <div className="dishes-hero-overlay"></div>
      </div>

      {/* Content */}
      <div className="dishes-hero-content">
        <div className="dishes-hero-text">
          {/* Main Heading */}
          <h1 className="dishes-hero-heading">
            Discover Amazing Dishes
          </h1>
          
          {/* Navigation Categories */}
          <div className="dishes-nav-categories">
            {categories.map((category) => (
              <button
                key={category.name}
                className={`dishes-nav-category ${activeTab === category.name ? 'active' : ''}`}
                onClick={() => setActiveTab(category.name)}
              >
                <FontAwesomeIcon icon={category.icon} className="dishes-category-icon" />
                <span className="dishes-category-name">{category.name}</span>
              </button>
            ))}
          </div>
          
          {/* Search Bar */}
          <div className="dishes-search-container">
            <form className="dishes-search-bar" onSubmit={handleSearch}>
              <FontAwesomeIcon icon={faSearch} className="dishes-search-icon" />
              <input
                type="text"
                placeholder="Search dishes, cuisines, restaurants, or moods..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="dishes-search-input"
                minLength={2}
              />
              <button type="submit" className="dishes-search-button" disabled={isSearching || !searchQuery || searchQuery.trim().length < 2}>
                <span className="dishes-search-text">{isSearching ? 'Searching...' : 'Search'}</span>
                <FontAwesomeIcon icon={faSearchIcon} className="dishes-search-icon-btn" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishesHeroBanner;
