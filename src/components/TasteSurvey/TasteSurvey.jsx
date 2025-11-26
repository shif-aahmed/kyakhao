import React, { useState, useEffect } from 'react';
import { getAllergies, submitUserAllergies, updateUserAllergies, updateUserPersonalization, getUserPersonalization, listCuisines, listRestaurants } from '../../api';
import './TasteSurvey.css';
import TasteSurveyCompletion from '../TasteSurveyCompletion/TasteSurveyCompletion';

const TasteSurvey = ({ isOpen, onClose, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState('');
  const [selectedSpiceLevel, setSelectedSpiceLevel] = useState('');
  const [selectedAllergies, setSelectedAllergies] = useState([]);
  const [showCompletion, setShowCompletion] = useState(false);
  const [allergyOptions, setAllergyOptions] = useState([]);
  const [allergiesLoading, setAllergiesLoading] = useState(false);
  const [allergiesMap, setAllergiesMap] = useState(new Map()); // Map allergy names to IDs
  const [allergiesNameToIdentifierMap, setAllergiesNameToIdentifierMap] = useState(new Map()); // Map allergy names to identifiers
  const [cuisinesMap, setCuisinesMap] = useState(new Map()); // Map cuisine names to IDs
  const [cuisinesIdToNameMap, setCuisinesIdToNameMap] = useState(new Map()); // Map cuisine IDs to names
  const [restaurantsMap, setRestaurantsMap] = useState(new Map()); // Map restaurant names to IDs

  const cuisineOptions = [
    'Pakistani',
    'Chinese', 
    'Italian',
    'BBQ/Grill',
    'Fusion',
    'I like everything'
  ];

  const restaurantOptions = [
    'Spice Hub',
    'The Grill House',
    'Burger Town',
    'Pasta Point'
  ];

  const spiceLevels = [
    'Mild',
    'Medium',
    'Spicy',
    'Extra Spicy'
  ];

  // Fetch allergies and cuisines from API
  useEffect(() => {
    const fetchAllergies = async () => {
      try {
        setAllergiesLoading(true);
        const data = await getAllergies();
        
        // Handle different response formats
        let allergiesData = [];
        
        if (Array.isArray(data)) {
          allergiesData = data;
        } else if (data && Array.isArray(data.items)) {
          allergiesData = data.items;
        } else if (data && Array.isArray(data.allergies)) {
          allergiesData = data.allergies;
        } else if (data && data.data && Array.isArray(data.data)) {
          allergiesData = data.data;
        } else {
          allergiesData = [];
        }
        
        // Map API response to component format (using name for display)
        const mappedAllergies = allergiesData.map((allergy) => ({
          id: allergy.id,
          name: allergy.name || '',
          identifier: allergy.identifier || ''
        }));
        
        // Create a map from allergy name to ID for later submission
        const nameToIdMap = new Map();
        const nameToIdentifierMap = new Map();
        mappedAllergies.forEach(allergy => {
          if (allergy.name && allergy.id) {
            nameToIdMap.set(allergy.name, allergy.id);
          }
          if (allergy.name && allergy.identifier) {
            nameToIdentifierMap.set(allergy.name, allergy.identifier);
          }
        });
        setAllergiesMap(nameToIdMap);
        setAllergiesNameToIdentifierMap(nameToIdentifierMap);
        
        // Extract names for the options array (component uses names for selection)
        const allergyNames = mappedAllergies.map(a => a.name).filter(Boolean);
        setAllergyOptions(allergyNames);
      } catch (err) {
        console.error('Error fetching allergies:', err);
        // Fallback to default options on error
        setAllergyOptions(['Wheat', 'Peanut', 'Milk', 'Eggs']);
      } finally {
        setAllergiesLoading(false);
      }
    };

    const fetchCuisines = async () => {
      try {
        const data = await listCuisines(100, 0);
        
        // Handle different response formats
        let cuisinesData = [];
        
        if (Array.isArray(data)) {
          cuisinesData = data;
        } else if (data && Array.isArray(data.items)) {
          cuisinesData = data.items;
        } else if (data && Array.isArray(data.cuisines)) {
          cuisinesData = data.cuisines;
        } else if (data && data.data && Array.isArray(data.data)) {
          cuisinesData = data.data;
        }
        
        // Create a map from cuisine name to ID and ID to name
        const nameToIdMap = new Map();
        const idToNameMap = new Map();
        cuisinesData.forEach(cuisine => {
          if (cuisine.name && cuisine.id) {
            nameToIdMap.set(cuisine.name, cuisine.id);
            idToNameMap.set(cuisine.id, cuisine.name);
          }
        });
        setCuisinesMap(nameToIdMap);
        setCuisinesIdToNameMap(idToNameMap);
      } catch (err) {
        console.error('Error fetching cuisines:', err);
      }
    };

    const fetchRestaurants = async () => {
      try {
        const data = await listRestaurants({ limit: 100, offset: 0 });
        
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
        
        // Create a map from restaurant name to ID
        const nameToIdMap = new Map();
        restaurantsData.forEach(restaurant => {
          if (restaurant.name && restaurant.id) {
            nameToIdMap.set(restaurant.name, restaurant.id);
          }
        });
        setRestaurantsMap(nameToIdMap);
      } catch (err) {
        console.error('Error fetching restaurants:', err);
      }
    };

    fetchAllergies();
    fetchCuisines();
    fetchRestaurants();
  }, []);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(1);
      setSelectedCuisine('');
      setSelectedRestaurant('');
      setSelectedSpiceLevel('');
      setSelectedAllergies([]);
      setShowCompletion(false);
    }
  }, [isOpen]);

  // Fetch existing personalization preferences when modal opens
  useEffect(() => {
    if (!isOpen) return;

    const loadExistingPersonalization = async () => {
      try {
        // Get user ID from sessionStorage
        const userDataStr = sessionStorage.getItem('userData');
        if (!userDataStr) return;

        const userData = JSON.parse(userDataStr);
        const userId = userData.id || userData.user_id || userData.userId;
        
        if (!userId) return;

        // Wait for cuisines to be loaded first
        if (cuisinesIdToNameMap.size === 0) {
          // Wait a bit and try again
          setTimeout(loadExistingPersonalization, 500);
          return;
        }

        // Fetch existing personalization
        const personalizationData = await getUserPersonalization(userId);
        
        // Handle different response formats
        let personalization = personalizationData;
        if (typeof personalizationData === 'string') {
          try {
            personalization = JSON.parse(personalizationData);
          } catch (e) {
            return;
          }
        }

        // Pre-populate form fields
        if (personalization) {
          // Map spice level
          if (personalization.spice_level) {
            setSelectedSpiceLevel(personalization.spice_level);
          }

          // Map favorite cuisine IDs to names
          if (personalization.favorite_cuisine_ids && personalization.favorite_cuisine_ids.length > 0) {
            const cuisineId = personalization.favorite_cuisine_ids[0]; // Take first one
            const cuisineName = cuisinesIdToNameMap.get(cuisineId);
            if (cuisineName && cuisineOptions.includes(cuisineName)) {
              setSelectedCuisine(cuisineName);
            }
          }

          // Note: Restaurant preferences would need restaurant API to map IDs to names
          // For now, we'll leave restaurant selection as is
        }
      } catch (err) {
        // Silently fail - user might not have personalization set yet
        console.log('No existing personalization found or error loading:', err);
      }
    };

    loadExistingPersonalization();
  }, [isOpen, cuisinesIdToNameMap]);

  const submitAllergiesToAPI = async (allergyNames) => {
    try {
      // Map allergy names to identifiers (like "wheat", "milk", "nuts")
      const allergyIdentifiers = allergyNames
        .map(name => allergiesNameToIdentifierMap.get(name))
        .filter(identifier => identifier); // Filter out any undefined identifiers

      if (allergyIdentifiers.length === 0) {
        return;
      }

      // Use POST endpoint for submitting user allergies
      await submitUserAllergies(allergyIdentifiers);

      // Also update using PUT endpoint if user ID is available (for existing users)
      const userDataStr = sessionStorage.getItem('userData');
      const userId = sessionStorage.getItem('userId');
      
      let actualUserId = userId;
      if (!actualUserId && userDataStr) {
        try {
          const userData = JSON.parse(userDataStr);
          actualUserId = userData.id || userData.user_id || userData.userId;
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }

      if (actualUserId) {
        // Also update using PUT endpoint for consistency
        await updateUserAllergies(actualUserId, allergyIdentifiers);
      }
    } catch (err) {
      console.error('Error submitting allergies:', err);
      // Continue even if submission fails
    }
  };

  const submitPersonalizationToAPI = async () => {
    try {
      // Get user ID from sessionStorage
      const userDataStr = sessionStorage.getItem('userData');
      if (!userDataStr) {
        console.warn('User data not found, skipping personalization update');
        return;
      }

      const userData = JSON.parse(userDataStr);
      const userId = userData.id || userData.user_id || userData.userId;
      
      if (!userId) {
        console.warn('User ID not found in user data, skipping personalization update');
        return;
      }

      // Map cuisine name to ID
      let favoriteCuisineIds = [];
      if (selectedCuisine && selectedCuisine !== 'I like everything') {
        const cuisineId = cuisinesMap.get(selectedCuisine);
        if (cuisineId) {
          favoriteCuisineIds = [cuisineId];
        }
      }

      // Map restaurant name to ID
      let preferredRestaurantIds = [];
      if (selectedRestaurant) {
        const restaurantId = restaurantsMap.get(selectedRestaurant);
        if (restaurantId) {
          preferredRestaurantIds = [restaurantId];
        }
      }

      // Prepare personalization data
      const personalizationData = {
        spice_level: selectedSpiceLevel || null,
        favorite_cuisine_ids: favoriteCuisineIds,
        preferred_restaurant_ids: preferredRestaurantIds
      };

      // Only submit if we have at least one field
      if (personalizationData.spice_level || personalizationData.favorite_cuisine_ids.length > 0) {
        await updateUserPersonalization(userId, personalizationData);
      }
    } catch (err) {
      console.error('Error submitting personalization:', err);
      // Continue even if submission fails
    }
  };

  const handleNext = async () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Survey completed - submit allergies and personalization, then show completion modal
      await submitAllergiesToAPI(selectedAllergies);
      await submitPersonalizationToAPI();
      setShowCompletion(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = async () => {
    await submitAllergiesToAPI(selectedAllergies);
    await submitPersonalizationToAPI();
    onComplete({
      cuisine: selectedCuisine,
      restaurant: selectedRestaurant,
      spiceLevel: selectedSpiceLevel,
      allergies: selectedAllergies
    });
  };

  const handleViewSuggestions = async () => {
    setShowCompletion(false);
    await submitAllergiesToAPI(selectedAllergies);
    await submitPersonalizationToAPI();
    onComplete({
      cuisine: selectedCuisine,
      restaurant: selectedRestaurant,
      spiceLevel: selectedSpiceLevel,
      allergies: selectedAllergies
    });
  };

  const handleEditPreferences = () => {
    setShowCompletion(false);
    setCurrentStep(1);
  };

  const handleCloseCompletion = () => {
    setShowCompletion(false);
    onClose();
  };

  const handleOptionSelect = (option) => {
    if (currentStep === 1) {
      setSelectedCuisine(option);
    } else if (currentStep === 2) {
      setSelectedRestaurant(option);
    } else if (currentStep === 3) {
      setSelectedSpiceLevel(option);
    } else if (currentStep === 4) {
      // Toggle allergy selection (allow multiple)
      setSelectedAllergies(prev => {
        if (prev.includes(option)) {
          return prev.filter(item => item !== option);
        } else {
          return [...prev, option];
        }
      });
    }
  };

  const getCurrentOptions = () => {
    if (currentStep === 1) return cuisineOptions;
    if (currentStep === 2) return restaurantOptions;
    if (currentStep === 3) return spiceLevels;
    if (currentStep === 4) return allergyOptions;
    return [];
  };

  const getCurrentQuestion = () => {
    if (currentStep === 1) return "Which type of cuisine do you enjoy the most?";
    if (currentStep === 2) return "Which restaurants do you usually prefer?";
    if (currentStep === 3) return "What spice level do you usually prefer?";
    if (currentStep === 4) return "Are you allergic to any of the following?";
    return "";
  };

  const getCurrentSelection = () => {
    if (currentStep === 1) return selectedCuisine;
    if (currentStep === 2) return selectedRestaurant;
    if (currentStep === 3) return selectedSpiceLevel;
    if (currentStep === 4) return selectedAllergies;
    return '';
  };

  const isOptionSelected = (option) => {
    if (currentStep === 1) return selectedCuisine === option;
    if (currentStep === 2) return selectedRestaurant === option;
    if (currentStep === 3) return selectedSpiceLevel === option;
    if (currentStep === 4) return selectedAllergies.includes(option);
    return false;
  };

  if (!isOpen) return null;

  if (showCompletion) {
    return (
      <TasteSurveyCompletion
        isOpen={true}
        onClose={handleCloseCompletion}
        onViewSuggestions={handleViewSuggestions}
        onEditPreferences={handleEditPreferences}
        surveyData={{
          cuisine: selectedCuisine,
          restaurant: selectedRestaurant,
          spiceLevel: selectedSpiceLevel,
          allergies: selectedAllergies
        }}
      />
    );
  }

  return (
    <div className="taste-survey-overlay" onClick={onClose}>
      <div className="taste-survey-modal-container-outer">
      <div className="taste-survey-container" data-step={currentStep} onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="taste-survey-close-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Progress Indicator */}
        <div className="taste-survey-progress">
          {currentStep}/4
        </div>

        {/* Question */}
        <h2 className="taste-survey-question">
          {getCurrentQuestion()}
        </h2>

        {/* Options Grid */}
        <div className={`taste-survey-options ${currentStep === 2 || currentStep === 3 || currentStep === 4 ? 'vertical-layout' : ''}`}>
          {getCurrentOptions().map((option, index) => (
            <button
              key={index}
              className={`taste-survey-option ${
                isOptionSelected(option) ? 'selected' : ''
              }`}
              onClick={() => handleOptionSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="taste-survey-navigation">
          <button 
            className="taste-survey-next-btn"
            onClick={handleNext}
          >
            {currentStep === 4 ? 'Finish Survey' : 'Next'}
          </button>
          {currentStep > 1 && (
            <button className="taste-survey-back-btn" onClick={handleBack}>
              Back
            </button>
          )}
          {currentStep === 1 && (
            <button className="taste-survey-skip-btn" onClick={handleSkip}>
              Skip
            </button>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};

export default TasteSurvey;
