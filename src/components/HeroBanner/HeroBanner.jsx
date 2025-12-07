import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { globalSearch } from '../../api';
import heroBannerImage from '../../assets/hero-banner.png';
import './HeroBanner.css';

// SVG Icons Components
const SearchAllIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M11.889 3.5421C11.8479 3.51458 11.7995 3.49989 11.75 3.49989C11.7005 3.49989 11.6521 3.51458 11.611 3.5421L3.611 8.8751C3.57682 8.89796 3.5488 8.92891 3.52944 8.96519C3.51008 9.00147 3.49997 9.04197 3.5 9.0831V19.5481C3.5 19.6861 3.612 19.7981 3.75 19.7981H19.75C19.8163 19.7981 19.8799 19.7718 19.9268 19.7249C19.9737 19.678 20 19.6144 20 19.5481V9.0831C20 9.04197 19.9899 9.00147 19.9706 8.96519C19.9512 8.92891 19.9232 8.89796 19.889 8.8751L11.889 3.5421ZM10.779 2.2941C11.0665 2.10233 11.4044 2 11.75 2C12.0956 2 12.4335 2.10233 12.721 2.2941L20.721 7.6271C21.208 7.9521 21.5 8.4981 21.5 9.0831V19.5481C21.5 20.0122 21.3156 20.4573 20.9874 20.7855C20.6592 21.1137 20.2141 21.2981 19.75 21.2981H3.75C3.52019 21.2981 3.29262 21.2528 3.0803 21.1649C2.86798 21.0769 2.67507 20.948 2.51256 20.7855C2.35006 20.623 2.22116 20.4301 2.13321 20.2178C2.04527 20.0055 2 19.7779 2 19.5481V9.0831C2 8.4981 2.292 7.9521 2.78 7.6271L10.779 2.2941Z" fill={isActive ? "#D42814" : "#000000"}/>
  </svg>
);

const AIPIXIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 2.00007C11.264 2.00007 11.525 2.01207 11.783 2.03607C11.437 2.64555 11.2004 3.31094 11.084 4.00207L11 4.00007C7.133 4.00007 4 7.13207 4 11.0001C4 14.8681 7.133 18.0001 11 18.0001C12.8205 18.0023 14.5699 17.2933 15.875 16.0241L16.025 15.8741C17.2936 14.569 18.0023 12.8201 18 11.0001L17.997 10.9151C18.6882 10.7984 19.3536 10.5615 19.963 10.2151C20.169 12.5181 19.4768 14.8116 18.031 16.6161L22.314 20.8991L20.899 22.3131L16.617 18.0311C15.0237 19.3083 13.042 20.003 11 20.0001C6.032 20.0001 2 15.9681 2 11.0001C2 6.03207 6.032 2.00007 11 2.00007ZM16.53 1.31907C16.5679 1.22545 16.6328 1.14527 16.7166 1.08881C16.8003 1.03236 16.899 1.0022 17 1.0022C17.101 1.0022 17.1997 1.03236 17.2834 1.08881C17.3672 1.14527 17.4321 1.22545 17.47 1.31907L17.724 1.93007C18.1487 2.96477 18.954 3.79724 19.974 4.25607L20.692 4.57607C20.7841 4.61843 20.8621 4.6863 20.9168 4.77164C20.9714 4.85698 21.0005 4.95621 21.0005 5.05757C21.0005 5.15892 20.9714 5.25816 20.9168 5.3435C20.8621 5.42884 20.7841 5.49671 20.692 5.53907L19.932 5.87707C18.9374 6.3234 18.146 7.12615 17.714 8.12707L17.467 8.69307C17.4286 8.78523 17.3637 8.86396 17.2806 8.91934C17.1975 8.97472 17.0999 9.00427 17 9.00427C16.9001 9.00427 16.8025 8.97472 16.7194 8.91934C16.6363 8.86396 16.5714 8.78523 16.533 8.69307L16.287 8.12807C15.8547 7.12642 15.0626 6.32323 14.067 5.87707L13.307 5.53907C13.2149 5.49671 13.1369 5.42884 13.0822 5.3435C13.0276 5.25816 12.9985 5.15892 12.9985 5.05757C12.9985 4.95621 13.0276 4.85698 13.0822 4.77164C13.1369 4.6863 13.2149 4.61843 13.307 4.57607L14.025 4.25607C15.0454 3.79745 15.8511 2.96495 16.276 1.93007L16.53 1.31907Z" fill={isActive ? "#D42814" : "#000000"}/>
  </svg>
);

const DishesIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M9 4C9 3.73478 9.10536 3.48043 9.29289 3.29289C9.48043 3.10536 9.73478 3 10 3H14C14.2652 3 14.5196 3.10536 14.7071 3.29289C14.8946 3.48043 15 3.73478 15 4C15 4.26522 14.8946 4.51957 14.7071 4.70711C14.5196 4.89464 14.2652 5 14 5H13V6.035C18.44 6.525 22.01 12.167 19.929 17.371C19.8548 17.5567 19.7266 17.7159 19.561 17.8281C19.3954 17.9402 19.2 18.0001 19 18H5C4.80018 17.9999 4.60498 17.9399 4.43957 17.8278C4.27416 17.7157 4.14613 17.5566 4.072 17.371C1.99 12.167 5.56 6.525 11 6.035V5H10C9.73478 5 9.48043 4.89464 9.29289 4.70711C9.10536 4.51957 9 4.26522 9 4ZM11.77 8C7.544 8 4.586 12.053 5.713 16H18.287C19.414 12.053 16.456 8 12.23 8H11.77ZM3 20C3 19.7348 3.10536 19.4804 3.29289 19.2929C3.48043 19.1054 3.73478 19 4 19H20C20.2652 19 20.5196 19.1054 20.7071 19.2929C20.8946 19.4804 21 19.7348 21 20C21 20.2652 20.8946 20.5196 20.7071 20.7071C20.5196 20.8946 20.2652 21 20 21H4C3.73478 21 3.48043 20.8946 3.29289 20.7071C3.10536 20.5196 3 20.2652 3 20Z" fill={isActive ? "#D42814" : "#000000"}/>
  </svg>
);

const RestaurantsIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M14.0512 6.549V6.552L15.1852 7.692L18.4262 4.442L18.4292 4.44L19.5632 5.576L16.3202 8.828L17.4542 9.968C17.4843 9.96669 17.5144 9.96402 17.5442 9.96C17.8372 9.91 18.1172 9.636 18.2642 9.486L18.2692 9.48L20.8652 6.877L22.0002 8.016L19.4032 10.62C18.8613 11.1522 18.1698 11.5064 17.4212 11.635C16.3219 11.8352 15.1878 11.5995 14.2592 10.978L14.2362 10.962L14.2102 10.944L12.8442 12.351L21.3532 20.863L20.2192 22L20.2172 21.998L13.5632 15.335L10.9662 18.095L3.66621 10.78C1.96721 8.948 1.53121 6.274 2.52421 4.198C2.76521 3.694 3.09021 3.225 3.50221 2.812L11.6562 11.228L13.0742 9.805L13.0352 9.76C12.1772 8.758 11.9872 7.392 12.4152 6.165C12.6216 5.57751 12.9576 5.044 13.3982 4.604L16.0002 2L17.1352 3.138L14.5372 5.74L14.4902 5.785C14.3302 5.936 14.0962 6.159 14.0572 6.463L14.0512 6.549ZM3.80921 5.523C3.44721 6.842 3.77221 8.428 4.86921 9.626L10.9302 15.7L12.3382 14.204L3.80921 5.523ZM2.20521 20.697L3.34021 21.84L7.88321 17.288L6.74821 16.145L2.20521 20.697Z" fill={isActive ? "#D42814" : "#000000"}/>
  </svg>
);

const DealsIcon = ({ isActive }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 22C1 22.54 1.45 23 2 23H15C15.56 23 16 22.54 16 22V21H1V22ZM8.5 9C4.75 9 1 11 1 15H16C16 11 12.25 9 8.5 9ZM3.62 13C4.73 11.45 7.09 11 8.5 11C9.91 11 12.27 11.45 13.38 13H3.62ZM1 17H16V19H1V17ZM18 5V1H16V5H11L11.23 7H20.79L19.39 21H18V23H19.72C20.56 23 21.25 22.35 21.35 21.53L23 5H18Z" fill={isActive ? "#D42814" : "#000000"}/>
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

  // Sync activeTab with current route (only for home page)
  useEffect(() => {
    const currentPath = location.pathname;
    
    // Only sync tabs when on home page
    if (currentPath === '/') {
      // Keep current activeTab - don't override it
      // This allows tabs to work on home page without navigation
    } else if (currentPath !== '/') {
      // If navigating away from home, reset to Search All when coming back
      // This is handled by the Home component
    }
  }, [location.pathname]);

  const handleCategoryClick = (category) => {
    const tabToSet = category.tabName || category.name;
    setActiveTab(tabToSet);
    
    // Only navigate if we're not already on the home page
    // All tabs should work on the home page without navigation
    if (location.pathname !== '/') {
      navigate('/', { state: { goToTab: tabToSet } });
    }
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
