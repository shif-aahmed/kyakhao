import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import heroBannerImage from '../../assets/hero-banner.png';
import './HeroBanner.css';

// SVG Icons Components
const SearchAllIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path fillRule="evenodd" clipRule="evenodd" d="M11.889 3.5421C11.8479 3.51458 11.7995 3.49989 11.75 3.49989C11.7005 3.49989 11.6521 3.51458 11.611 3.5421L3.611 8.8751C3.57682 8.89796 3.5488 8.92891 3.52944 8.96519C3.51008 9.00147 3.49997 9.04197 3.5 9.0831V19.5481C3.5 19.6861 3.612 19.7981 3.75 19.7981H19.75C19.8163 19.7981 19.8799 19.7718 19.9268 19.7249C19.9737 19.678 20 19.6144 20 19.5481V9.0831C20 9.04197 19.9899 9.00147 19.9706 8.96519C19.9512 8.92891 19.9232 8.89796 19.889 8.8751L11.889 3.5421ZM10.779 2.2941C11.0665 2.10233 11.4044 2 11.75 2C12.0956 2 12.4335 2.10233 12.721 2.2941L20.721 7.6271C21.208 7.9521 21.5 8.4981 21.5 9.0831V19.5481C21.5 20.0122 21.3156 20.4573 20.9874 20.7855C20.6592 21.1137 20.2141 21.2981 19.75 21.2981H3.75C3.52019 21.2981 3.29262 21.2528 3.0803 21.1649C2.86798 21.0769 2.67507 20.948 2.51256 20.7855C2.35006 20.623 2.22116 20.4301 2.13321 20.2178C2.04527 20.0055 2 19.7779 2 19.5481V9.0831C2 8.4981 2.292 7.9521 2.78 7.6271L10.779 2.2941Z" fill={isActive ? "#D42814" : "#000000"}/>
  </svg>
);

const AIPIXIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M11 2C6.032 2 2 6.032 2 11C2 15.968 6.032 20 11 20C15.968 20 20 15.968 20 11" fill={isActive ? "#D42814" : "#000000"} />
  </svg>
);

const DishesIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 3C7 3 4 7 4 11C4 15 7 18 12 18C17 18 20 15 20 11C20 7 17 3 12 3Z" fill={isActive ? "#D42814" : "#000000"} />
  </svg>
);

const RestaurantsIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L20 10L12 22L4 10L12 2Z" fill={isActive ? "#D42814" : "#000000"} />
  </svg>
);

const DealsIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M4 10H20V14H4V10Z" fill={isActive ? "#D42814" : "#000000"} />
  </svg>
);

const categories = [
  { name: 'Search All', icon: SearchAllIcon, path: '/', tabName: 'Search All' },
  { name: 'AIPIX', icon: AIPIXIcon, path: '/', tabName: 'AIPIX' },
  { name: 'Dishes', icon: DishesIcon, path: '/', tabName: 'Dishes' },
  { name: 'Restaurants', icon: RestaurantsIcon, path: '/', tabName: 'Restaurants' },
  { name: 'Deals', icon: DealsIcon, path: '/', tabName: 'Deals' },
];

const HeroBanner = ({ activeTab, setActiveTab }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname;
    if (currentPath === '/') {
    }
  }, [location.pathname]);

  const handleCategoryClick = (category) => {
    const tabToSet = category.tabName || category.name;
    setActiveTab(tabToSet);

    if (location.pathname !== '/') {
      navigate('/', { state: { goToTab: tabToSet } });
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchQuery || searchQuery.trim().length < 2) {
      return;
    }

    setIsSearching(true);

    try {
      sessionStorage.setItem('searchQuery', searchQuery.trim());

      navigate('/search', {
        state: { query: searchQuery.trim() }
      });
    } catch (error) {
      console.error('Search error:', error);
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
      <div className="hero-background">
        <img src={heroBannerImage} alt="Food background" />
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-heading">What's cooking today?</h1>

          <div className="nav-categories">
            {categories.map((category) => {
              const IconComponent = category.icon;
              const tabName = category.tabName || category.name;
              const isActive = activeTab === tabName || activeTab === category.name;

              return (
                <button
                  key={category.name}
                  className={`nav-category ${isActive ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(category)}
                >
                  <div className="category-icon-wrapper">
                    <IconComponent isActive={isActive} />
                  </div>
                  <span className="category-name">{category.name}</span>
                </button>
              );
            })}
          </div>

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
              <button
                type="submit"
                className="search-button"
                disabled={isSearching || !searchQuery || searchQuery.trim().length < 2}
              >
                <span className="search-text">
                  {isSearching ? 'Searching...' : 'Search'}
                </span>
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