import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faVideo,             // Vlogs
  faUtensils,          // Restaurants
  faFireFlameCurved,   // Trending
  faTags,              // Deals
  faMagnifyingGlass,   // Search Icon
} from "@fortawesome/free-solid-svg-icons";
import { globalSearch } from '../../api';
import heroBannerImage from '../../assets/hero-banner.png';
import './HeroBanner.css';

const HeroBanner = ({ activeTab, setActiveTab }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { name: 'Search All', icon: faMagnifyingGlass },
    { name: 'Vlogs', icon: faVideo },
    { name: 'Restaurants', icon: faUtensils },
    { name: 'Trending', icon: faFireFlameCurved },
    { name: 'Deals', icon: faTags },
  ];

  const handleCategoryClick = (categoryName) => {
    setActiveTab(categoryName);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchQuery || searchQuery.trim().length < 2) {
      return;
    }

    setIsSearching(true);
    
    try {
      const results = await globalSearch(searchQuery.trim(), 50);
      
      // Navigate to a search results page or handle results
      // For now, we'll store results in sessionStorage and navigate
      sessionStorage.setItem('searchQuery', searchQuery.trim());
      sessionStorage.setItem('searchResults', JSON.stringify(results));
      
      // Navigate to search results or update the current view
      // You can customize this based on your app's routing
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
    <div className="hero-banner">
      {/* Background Image */}
      <div className="hero-background">
        <img
          src={heroBannerImage}
          alt="Food background"
        />
        <div className="hero-overlay"></div>
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-heading">What's cooking today?</h1>

          {/* Navigation Categories */}
          <div className="nav-categories">
            {categories.map((category) => (
              <button
                key={category.name}
                className={`nav-category ${activeTab === category.name ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category.name)}
              >
                <FontAwesomeIcon icon={category.icon} className="category-icon" />
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="search-container">
            <form className="search-bar" onSubmit={handleSearch}>
              <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
              <input
                type="text"
                placeholder="Search dishes, cuisines, restaurants, or moods..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="search-input"
                minLength={2}
              />
              <button type="submit" className="search-button" disabled={isSearching || !searchQuery || searchQuery.trim().length < 2}>
                <span className="search-text">{isSearching ? 'Searching...' : 'Search'}</span>
                <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon-btn" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
