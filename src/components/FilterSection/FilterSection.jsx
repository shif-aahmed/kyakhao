import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import './FilterSection.css';

// Determine API base URL
const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_BASE_URL) ||
  (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.API_BASE_URL) ||
  'http://localhost:5000';

const FilterSection = () => {
  const [selectedCuisine, setSelectedCuisine] = useState('All Cuisines');
  const [selectedMealType, setSelectedMealType] = useState('All Meal Types');
  const [selectedDietary, setSelectedDietary] = useState('All Dietary');
  const [priceRange, setPriceRange] = useState([5, 100]);
  const [spiceLevel, setSpiceLevel] = useState(0);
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

  const mealTypes = [
    'All Meal Types', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Desserts', 'Beverages'
  ];

  const dietaryOptions = [
    'All Dietary', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo'
  ];

  const handleCuisineChange = async (cuisine) => {
    setSelectedCuisine(cuisine);
    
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
  };

  const handleDietaryChange = (dietary) => {
    setSelectedDietary(dietary);
  };

  const handlePriceRangeChange = (value) => {
    setPriceRange([parseInt(value), 100]);
  };

  const handleSpiceLevelChange = (value) => {
    setSpiceLevel(parseInt(value));
  };

  const clearFilters = () => {
    setSelectedCuisine('All Cuisines');
    setSelectedMealType('All Meal Types');
    setSelectedDietary('All Dietary');
    setPriceRange([5, 100]);
    setSpiceLevel(0);
  };

  const applyFilters = () => {
    // Handle filter application logic here
    console.log('Filters applied:', {
      cuisine: selectedCuisine,
      mealType: selectedMealType,
      dietary: selectedDietary,
      priceRange,
      spiceLevel
    });
  };

  return (
    <div className="filter-section-container">
      <div className="filter-card">
        {/* First Row - Two Dropdowns */}
        <div className="filter-row">
          <div className="filter-group">
            <label className="filter-label">All Cuisines</label>
            <div className="dropdown-container">
              <button className="dropdown-button">
                <span>{selectedCuisine}</span>
                <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
              </button>
              <div className="dropdown-menu">
                {cuisines.map((cuisine) => (
                  <button
                    key={cuisine}
                    className={`dropdown-option ${selectedCuisine === cuisine ? 'selected' : ''}`}
                    onClick={() => handleCuisineChange(cuisine)}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="filter-group">
            <label className="filter-label">All Meal Types</label>
            <div className="dropdown-container">
              <button className="dropdown-button">
                <span>{selectedMealType}</span>
                <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
              </button>
              <div className="dropdown-menu">
                {mealTypes.map((mealType) => (
                  <button
                    key={mealType}
                    className={`dropdown-option ${selectedMealType === mealType ? 'selected' : ''}`}
                    onClick={() => handleMealTypeChange(mealType)}
                  >
                    {mealType}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Second Row - One Dropdown and Price Range */}
        <div className="filter-row">
          <div className="filter-group">
            <label className="filter-label">All Dietary</label>
            <div className="dropdown-container">
              <button className="dropdown-button">
                <span>{selectedDietary}</span>
                <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
              </button>
              <div className="dropdown-menu">
                {dietaryOptions.map((dietary) => (
                  <button
                    key={dietary}
                    className={`dropdown-option ${selectedDietary === dietary ? 'selected' : ''}`}
                    onClick={() => handleDietaryChange(dietary)}
                  >
                    {dietary}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="filter-group price-range-group">
            <label className="filter-label">Price Range: ${priceRange[0]} - ${priceRange[1]}</label>
            <div className="slider-container">
              <input
                type="range"
                min="5"
                max="100"
                value={priceRange[0]}
                onChange={(e) => handlePriceRangeChange(e.target.value)}
                className="range-slider"
              />
            </div>
          </div>
        </div>

        {/* Third Row - Spice Level Slider */}
        <div className="filter-row">
          <div className="filter-group spice-level-group">
            <label className="filter-label">Spice Level: {spiceLevel} / 5</label>
            <div className="slider-container">
              <input
                type="range"
                min="0"
                max="5"
                value={spiceLevel}
                onChange={(e) => handleSpiceLevelChange(e.target.value)}
                className="range-slider"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="filter-actions">
          <button className="apply-filters-btn" onClick={applyFilters}>
            Apply Filters
          </button>
          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;










