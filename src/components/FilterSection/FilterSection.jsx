import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
<<<<<<< HEAD
import { faFilter } from '@fortawesome/free-solid-svg-icons';
import UniversalDropdown from '../UniversalDropdown/UniversalDropdown';
import './FilterSection.css';

const FilterSection = ({ onFiltersChange }) => {
=======
import { faFilter, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import './FilterSection.css';

const FilterSection = () => {
>>>>>>> temp-backup
  const [activeTab, setActiveTab] = useState('New in Town');
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [priceRange, setPriceRange] = useState([20, 80]);
  const [spiceLevel, setSpiceLevel] = useState(1);
  const [rating, setRating] = useState(3);
  const [showFilters, setShowFilters] = useState(true);

  const tabs = ['New in Town', 'Trending Dishes', 'Underrated Picks'];
  
<<<<<<< HEAD
  const cuisineOptions = [
    { value: '', label: 'All Cuisines' },
    { value: 'Italian', label: 'Italian' },
    { value: 'Mexican', label: 'Mexican' },
    { value: 'Indian', label: 'Indian' },
    { value: 'Chinese', label: 'Chinese' },
    { value: 'Japanese', label: 'Japanese' },
    { value: 'Korean', label: 'Korean' },
    { value: 'Thai', label: 'Thai' },
    { value: 'French', label: 'French' },
    { value: 'Spanish', label: 'Spanish' },
    { value: 'Mediterranean', label: 'Mediterranean' },
    { value: 'American', label: 'American' },
    { value: 'Middle Eastern', label: 'Middle Eastern' }
=======
  const cuisines = [
    'Italian', 'Mexican', 'Indian', 'Chinese', 'Japanese', 'Korean', 
    'Thai', 'French', 'Spanish', 'Mediterranean', 'American', 'Middle Eastern'
>>>>>>> temp-backup
  ];

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const handleCuisineChange = (cuisine) => {
    setSelectedCuisine(cuisine);
  };

  const handlePriceRangeChange = (index, value) => {
    const newRange = [...priceRange];
    newRange[index] = parseInt(value);
    setPriceRange(newRange);
  };

  const handleSpiceLevelChange = (value) => {
    setSpiceLevel(parseInt(value));
  };

  const handleRatingChange = (value) => {
    setRating(parseInt(value));
  };

<<<<<<< HEAD
  const applyFilters = () => {
    const filters = {
      cuisine: selectedCuisine,
      priceRange: priceRange,
      spiceLevel: spiceLevel,
      rating: rating
    };
    console.log('Applied filters:', filters);
    if (onFiltersChange) {
      onFiltersChange(filters);
    }
  };

=======
>>>>>>> temp-backup
  const clearFilters = () => {
    setSelectedCuisine('');
    setPriceRange([20, 80]);
    setSpiceLevel(1);
    setRating(3);
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  return (
    <div className="filter-section-container">
      <div className="filter-section-content">
        {/* Navigation and Filter Container */}
        <div className="nav-filter-container">
          {/* Navigation Tabs */}
          <div className="nav-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => handleTabClick(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

<<<<<<< HEAD
         
=======
          {/* Filter Button */}
          <div className="filter-button-container">
            <button className="filter-button" onClick={toggleFilters}>
              <FontAwesomeIcon icon={faFilter} className="filter-icon" />
              Filter
            </button>
          </div>
>>>>>>> temp-backup
        </div>

        {/* Filter Section */}
        <div className="filter-panel">
          <div className="filter-content">
            {/* Cuisine Dropdown */}
<<<<<<< HEAD
            <div style={{ width: '94%' }}>
              <UniversalDropdown
                label="Cuisine"
                value={selectedCuisine || 'All Cuisines'}
                options={cuisineOptions}
                onChange={handleCuisineChange}
                placeholder="All Cuisines"
              />
=======
            <div className="filter-group">
              <label className="filter-label">Cuisine</label>
              <div className="cuisine-dropdown">
                <button className="cuisine-button">
                  <span>{selectedCuisine || 'Cuisine'}</span>
                  <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
                </button>
                <div className="cuisine-options">
                  {cuisines.map((cuisine) => (
                    <button
                      key={cuisine}
                      className={`cuisine-option ${selectedCuisine === cuisine ? 'selected' : ''}`}
                      onClick={() => handleCuisineChange(cuisine)}
                    >
                      {cuisine}
                    </button>
                  ))}
                </div>
              </div>
>>>>>>> temp-backup
            </div>

            {/* Price Range Slider */}
            <div className="filter-group">
              <label className="filter-label">Price Range: ${priceRange[0]} - ${priceRange[1]}</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceRange[0]}
                  onChange={(e) => handlePriceRangeChange(0, e.target.value)}
                  className="slider"
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceRange[1]}
                  onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                  className="slider"
                />
              </div>
            </div>

            {/* Spice Level Slider */}
            <div className="filter-group">
              <label className="filter-label">Spice Level: 1 - {spiceLevel}</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={spiceLevel}
                  onChange={(e) => handleSpiceLevelChange(e.target.value)}
                  className="slider"
                />
              </div>
            </div>

            {/* Rating Slider */}
            <div className="filter-group">
              <label className="filter-label">Rating: {rating} - 5 Stars</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={rating}
                  onChange={(e) => handleRatingChange(e.target.value)}
                  className="slider"
                />
              </div>
            </div>

<<<<<<< HEAD
            {/* Filter Actions */}
            <div className="filter-actions">
              <button className="apply-filters-btn" onClick={applyFilters}>
                Apply Filters
              </button>
=======
            {/* Clear Filters Button */}
            <div className="filter-group">
>>>>>>> temp-backup
              <button className="clear-filters-btn" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;
