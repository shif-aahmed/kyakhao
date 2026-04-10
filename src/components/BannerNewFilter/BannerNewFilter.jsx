import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import './BannerNewFilter.css';

const BannerNewFilter = ({ onFiltersChange = () => {} }) => {
  const [selectedCuisine, setSelectedCuisine] = useState('All Cuisines');
  const [selectedMealType, setSelectedMealType] = useState('All Meal Types');
  const [minPrice, setMinPrice] = useState(5);
  const [maxPrice, setMaxPrice] = useState(100);
  const [spiceLevel, setSpiceLevel] = useState(0);
  const [selectedDietary, setSelectedDietary] = useState('All Dietary');

  const [openDropdown, setOpenDropdown] = useState(null);
  const [cuisines, setCuisines] = useState(['All Cuisines']);
  const [cuisinesMap, setCuisinesMap] = useState(new Map());

  // Frontend-only cuisines setup
  useEffect(() => {
    const cuisineList = [
      'All Cuisines',
      'Italian',
      'Mexican',
      'Indian',
      'Chinese',
      'Japanese',
      'Korean',
      'Thai',
      'French',
      'Spanish',
      'Mediterranean',
      'American',
      'Middle Eastern'
    ];

    const cuisineMap = new Map();
    cuisineList.forEach((cuisine, index) => {
      if (cuisine !== 'All Cuisines') {
        cuisineMap.set(cuisine, index);
      }
    });

    setCuisines(cuisineList);
    setCuisinesMap(cuisineMap);
  }, []);

  const dietaryOptions = [
    'All Dietary', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo'
  ];

  const mealTypes = [
    'All Meal Types', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Desserts', 'Beverages'
  ];

  const toggleDropdown = (type) => {
    setOpenDropdown(openDropdown === type ? null : type);
  };

  const handleCuisineChange = (cuisine) => {
    setSelectedCuisine(cuisine);
    setOpenDropdown(null);
  };

  const handleMealTypeChange = (mealType) => {
    setSelectedMealType(mealType);
    setOpenDropdown(null);
  };

  const handleMinPriceChange = (value) => {
    const min = parseInt(value);
    setMinPrice(min);
    if (min > maxPrice) {
      setMaxPrice(min);
    }
  };

  const handleMaxPriceChange = (value) => {
    const max = parseInt(value);
    setMaxPrice(max);
    if (max < minPrice) {
      setMinPrice(max);
    }
  };

  const handleSpiceLevelChange = (value) => setSpiceLevel(parseInt(value));

  const handleDietaryChange = (dietary) => {
    setSelectedDietary(dietary);
    setOpenDropdown(null);
  };

  const clearFilters = () => {
    setSelectedCuisine('All Cuisines');
    setSelectedMealType('All Meal Types');
    setSelectedDietary('All Dietary');
    setMinPrice(5);
    setMaxPrice(100);
    setSpiceLevel(0);
    onFiltersChange(null);
  };

  const applyFilters = () => {
    const filterData = {
      cuisine: selectedCuisine,
      mealType: selectedMealType,
      dietary: selectedDietary,
      price: [minPrice, maxPrice],
      spiceLevel,
    };

    console.log('Filters applied:', filterData);
    onFiltersChange(filterData);
  };

  return (
    <div className="banner-new-filter">
      <div className="banner-new-filter-container">
        <div className="banner-new-filter-card">

          <div className="banner-new-filter-row">
            <div className="banner-new-filter-group">
              <label className="banner-new-filter-label">Cuisine Type</label>
              <div className="banner-new-filter-dropdown-container">
                <button
                  className="banner-new-filter-dropdown-button"
                  onClick={() => toggleDropdown('cuisine')}
                >
                  <span>{selectedCuisine}</span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`banner-new-filter-dropdown-icon ${openDropdown === 'cuisine' ? 'rotated' : ''}`}
                  />
                </button>
                {openDropdown === 'cuisine' && (
                  <div className="banner-new-filter-dropdown-menu open">
                    {cuisines.map((cuisine) => (
                      <button
                        key={cuisine}
                        className={`banner-new-filter-dropdown-option ${selectedCuisine === cuisine ? 'selected' : ''}`}
                        onClick={() => handleCuisineChange(cuisine)}
                      >
                        {cuisine}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="banner-new-filter-group">
              <label className="banner-new-filter-label">Meal Type</label>
              <div className="banner-new-filter-dropdown-container">
                <button
                  className="banner-new-filter-dropdown-button"
                  onClick={() => toggleDropdown('mealType')}
                >
                  <span>{selectedMealType}</span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`banner-new-filter-dropdown-icon ${openDropdown === 'mealType' ? 'rotated' : ''}`}
                  />
                </button>
                {openDropdown === 'mealType' && (
                  <div className="banner-new-filter-dropdown-menu open">
                    {mealTypes.map((mealType) => (
                      <button
                        key={mealType}
                        className={`banner-new-filter-dropdown-option ${selectedMealType === mealType ? 'selected' : ''}`}
                        onClick={() => handleMealTypeChange(mealType)}
                      >
                        {mealType}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="banner-new-filter-row">
            <div className="banner-new-filter-group">
              <label className="banner-new-filter-label">Dietary Needs</label>
              <div className="banner-new-filter-dropdown-container">
                <button
                  className="banner-new-filter-dropdown-button"
                  onClick={() => toggleDropdown('dietary')}
                >
                  <span>{selectedDietary}</span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`banner-new-filter-dropdown-icon ${openDropdown === 'dietary' ? 'rotated' : ''}`}
                  />
                </button>
                {openDropdown === 'dietary' && (
                  <div className="banner-new-filter-dropdown-menu open">
                    {dietaryOptions.map((dietary) => (
                      <button
                        key={dietary}
                        className={`banner-new-filter-dropdown-option ${selectedDietary === dietary ? 'selected' : ''}`}
                        onClick={() => handleDietaryChange(dietary)}
                      >
                        {dietary}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="banner-new-filter-group banner-new-filter-price-range-group">
              <label className="banner-new-filter-label">Price Range</label>
              <div className="banner-new-filter-price-inputs">
                <div className="banner-new-filter-price-input-group">
                  <label className="banner-new-filter-price-label">Min: ${minPrice}</label>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    value={minPrice}
                    onChange={(e) => handleMinPriceChange(e.target.value)}
                    className="banner-new-filter-range-slider"
                  />
                </div>
                <div className="banner-new-filter-price-input-group">
                  <label className="banner-new-filter-price-label">Max: ${maxPrice}</label>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    value={maxPrice}
                    onChange={(e) => handleMaxPriceChange(e.target.value)}
                    className="banner-new-filter-range-slider"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="banner-new-filter-row">
            <div className="banner-new-filter-group banner-new-filter-spice-level-group">
              <label className="banner-new-filter-label">Spice Level: {spiceLevel} / 5</label>
              <input
                type="range"
                min="0"
                max="5"
                value={spiceLevel}
                onChange={(e) => handleSpiceLevelChange(e.target.value)}
                className="banner-new-filter-range-slider"
              />
            </div>
          </div>

          <div className="banner-new-filter-row">
            <div className="banner-new-filter-actions">
              <button className="banner-new-filter-apply-btn" onClick={applyFilters}>Apply Filters</button>
              <button className="banner-new-filter-clear-btn" onClick={clearFilters}>Clear Filters</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BannerNewFilter;