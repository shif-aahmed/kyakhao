import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import './BannerNewFilter.css';

// Determine API base URL
const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_BASE_URL) ||
  (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.API_BASE_URL) ||
  'http://localhost:5000';

const BannerNewFilter = ({ onFiltersChange = () => {} }) => {
  const [selectedCuisine, setSelectedCuisine] = useState('All Cuisines');
  const [selectedMealType, setSelectedMealType] = useState('All Meal Types');
  // Filters per layout: Cuisine, Meal Type, Dietary, Price + Spice Level
  const [minPrice, setMinPrice] = useState(5);
  const [maxPrice, setMaxPrice] = useState(100);
  const [spiceLevel, setSpiceLevel] = useState(0);
  const [selectedDietary, setSelectedDietary] = useState('All Dietary');

  // ✅ New: Track which dropdown is open
  const [openDropdown, setOpenDropdown] = useState(null);
  const [cuisines, setCuisines] = useState(['All Cuisines']);
  const [cuisinesMap, setCuisinesMap] = useState(new Map());

  // Fetch cuisines from API
  useEffect(() => {
    const fetchCuisines = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/cuisines/?limit=100&offset=0`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch cuisines: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // Handle different response formats
        let cuisinesData = [];
        
        if (typeof data === 'string') {
          try {
            cuisinesData = JSON.parse(data);
          } catch (e) {
            cuisinesData = [];
          }
        } else if (Array.isArray(data)) {
          cuisinesData = data;
        } else if (data && Array.isArray(data.items)) {
          cuisinesData = data.items;
        } else if (data && Array.isArray(data.cuisines)) {
          cuisinesData = data.cuisines;
        } else if (data && data.data && Array.isArray(data.data)) {
          cuisinesData = data.data;
        } else {
          cuisinesData = [];
        }
        
        // Map API response to cuisine names and store IDs
        const cuisineMap = new Map();
        const cuisineNames = cuisinesData.map((cuisine) => {
          const cuisineId = cuisine.id || cuisine.cuisine_id;
          const cuisineName = cuisine.name || cuisine.cuisine_name || cuisine.title || '';
          if (cuisineId && cuisineName) {
            cuisineMap.set(cuisineName, cuisineId);
          }
          return cuisineName;
        }).filter(Boolean);
        
        // Add "All Cuisines" at the beginning
        setCuisines(['All Cuisines', ...cuisineNames]);
        setCuisinesMap(cuisineMap);
      } catch (err) {
        console.error('Error fetching cuisines:', err);
        // Keep default cuisines on error
        setCuisines(['All Cuisines', 'Italian', 'Mexican', 'Indian', 'Chinese', 'Japanese',
          'Korean', 'Thai', 'French', 'Spanish', 'Mediterranean', 'American', 'Middle Eastern']);
      }
    };

    fetchCuisines();
  }, []);

  const dietaryOptions = [
    'All Dietary', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo'
  ];

  const mealTypes = [
    'All Meal Types', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Desserts', 'Beverages'
  ];

  // Only the needed dropdown option lists per design

  const toggleDropdown = (type) => {
    setOpenDropdown(openDropdown === type ? null : type);
  };

  const handleCuisineChange = async (cuisine) => {
    setSelectedCuisine(cuisine);
    setOpenDropdown(null);
    
    // Fetch cuisine details if a specific cuisine is selected (not "All Cuisines")
    if (cuisine !== 'All Cuisines') {
      const cuisineId = cuisinesMap.get(cuisine);
      if (cuisineId) {
        try {
          const response = await fetch(`${API_BASE_URL}/api/v1/cuisines/${cuisineId}`);
          
          if (response.ok) {
            const data = await response.json();
            
            // Handle different response formats
            let cuisineData = null;
            
            if (typeof data === 'string') {
              try {
                cuisineData = JSON.parse(data);
              } catch (e) {
                cuisineData = null;
              }
            } else if (data && data.data) {
              cuisineData = data.data;
            } else if (data && data.cuisine) {
              cuisineData = data.cuisine;
            } else {
              cuisineData = data;
            }
            
            // Cuisine details fetched - can be used for additional functionality if needed
            console.log('Cuisine details:', cuisineData);
          }
        } catch (err) {
          console.error('Error fetching cuisine details:', err);
        }
      }
    }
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

          {/* Row 1: Cuisine Type | Meal Type */}
          <div className="banner-new-filter-row">
            {/* Cuisine */}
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

            {/* Meal Type */}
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

          {/* Row 2: Dietary Needs | Price Range */}
          <div className="banner-new-filter-row">
            {/* Dietary */}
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

            {/* Price Range */}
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

          {/* Row 3: Spice Level (below Dietary Needs) */}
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

          {/* Row 4: Action Buttons */}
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






