import React, { useState, useEffect } from 'react';
import { getAllergies, submitUserAllergies } from '../../api';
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

  // Fetch allergies from API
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
        mappedAllergies.forEach(allergy => {
          if (allergy.name && allergy.id) {
            nameToIdMap.set(allergy.name, allergy.id);
          }
        });
        setAllergiesMap(nameToIdMap);
        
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

    fetchAllergies();
  }, []);

  const submitAllergiesToAPI = async (allergyNames) => {
    if (!allergyNames || allergyNames.length === 0) {
      // Submit empty array if no allergies selected
      try {
        await submitUserAllergies([]);
      } catch (err) {
        console.error('Error submitting allergies:', err);
      }
      return;
    }

    // Map allergy names to UUIDs
    const allergyIds = allergyNames
      .map(name => allergiesMap.get(name))
      .filter(id => id); // Filter out any undefined IDs

    try {
      await submitUserAllergies(allergyIds);
    } catch (err) {
      console.error('Error submitting allergies:', err);
      // Continue even if submission fails
    }
  };

  const handleNext = async () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Survey completed - submit allergies and show completion modal
      await submitAllergiesToAPI(selectedAllergies);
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
