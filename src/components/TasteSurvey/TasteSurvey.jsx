import React, { useState, useEffect } from 'react';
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

  // Mock allergy data (replaces API)
  useEffect(() => {
    const mockAllergies = ['Wheat', 'Peanut', 'Milk', 'Eggs'];
    setAllergyOptions(mockAllergies);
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

  const handleNext = async () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowCompletion(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = async () => {
    onComplete({
      cuisine: selectedCuisine,
      restaurant: selectedRestaurant,
      spiceLevel: selectedSpiceLevel,
      allergies: selectedAllergies
    });
  };

  const handleViewSuggestions = async () => {
    setShowCompletion(false);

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
        
        <button className="taste-survey-close-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>

        <div className="taste-survey-progress">
          {currentStep}/4
        </div>

        <h2 className="taste-survey-question">
          {getCurrentQuestion()}
        </h2>

        <div className={`taste-survey-options ${currentStep === 2 || currentStep === 3 || currentStep === 4 ? 'vertical-layout' : ''}`}>
          {getCurrentOptions().map((option, index) => (
            <button
              key={index}
              className={`taste-survey-option ${isOptionSelected(option) ? 'selected' : ''}`}
              onClick={() => handleOptionSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>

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