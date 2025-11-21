import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './TasteSurveyCompletion.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';

const TasteSurveyCompletion = ({ isOpen, onClose, onViewSuggestions, onEditPreferences, surveyData }) => {
  const navigate = useNavigate();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleShowSuggestions = () => {
    onClose();
    try { 
      sessionStorage.setItem('didSkipTasteSurvey', '1');
      // Ensure subscription flag is maintained in both storages
      sessionStorage.setItem('hasSubscription', '1');
      localStorage.setItem('hasSubscription', '1');
    } catch {}
    navigate('/ai-picks', { replace: true });
  };

  if (!isOpen) return null;

  const getCuisineText = (cuisine) => {
    if (cuisine === 'Pakistani') return 'Pakistani & Indian';
    if (cuisine === 'Chinese') return 'Chinese & Asian';
    if (cuisine === 'Italian') return 'Italian & Mediterranean';
    if (cuisine === 'BBQ/Grill') return 'BBQ & Grilled';
    if (cuisine === 'Fusion') return 'Fusion & Modern';
    if (cuisine === 'I like everything') return 'All Cuisines';
    return cuisine;
  };

  const getSpiceText = (spice) => {
    if (spice === 'Mild') return 'Mild';
    if (spice === 'Medium') return 'Medium';
    if (spice === 'Spicy') return 'Spicy';
    if (spice === 'Extra Spicy') return 'Extra Spicy';
    return spice;
  };

  const getRestaurantText = (restaurant) => {
    return restaurant || 'Not selected';
  };

  const getAllergiesText = (allergies) => {
    if (!allergies || allergies.length === 0) return 'None';
    return allergies.join(', ');
  };

  return (
    <div className="taste-survey-completion-overlay" onClick={onClose}>
      <div className="taste-survey-modal-container-outer taste-survey-completion-outer">
        <div className="taste-survey-completion-container" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="taste-survey-completion-close-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Success Icon */}
        <div className="taste-survey-completion-icon">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="64" rx="32" fill="#FFF0F0"/>
            <rect width="64" height="64" rx="32" stroke="white"/>
            <path d="M47.0309 31.9999C47.0309 23.699 40.3018 16.9699 32.0009 16.9699C23.7 16.9699 16.9709 23.699 16.9709 31.9999C16.9709 40.3008 23.7 47.0299 32.0009 47.0299C40.3018 47.0299 47.0309 40.3008 47.0309 31.9999ZM50.3709 31.9999C50.3709 42.1453 42.1463 50.3699 32.0009 50.3699C21.8554 50.3699 13.6309 42.1453 13.6309 31.9999C13.6309 21.8544 21.8554 13.6299 32.0009 13.6299C42.1463 13.6299 50.3709 21.8544 50.3709 31.9999Z" fill="#D42814"/>
            <path d="M35.9565 27.3649C36.6123 26.83 37.5792 26.8677 38.1906 27.4791C38.8021 28.0905 38.8399 29.0575 38.3048 29.7134L38.1906 29.8405L31.5106 36.5205C30.8992 37.1321 29.9323 37.1698 29.2765 36.6347L29.1492 36.5205L25.8092 33.1805L25.695 33.0534C25.16 32.3975 25.1978 31.4305 25.8092 30.8191C26.4206 30.2077 27.3875 30.17 28.0435 30.7049L28.1707 30.8191L30.3299 32.9783L35.8292 27.4791L35.9565 27.3649Z" fill="#D42814"/>
          </svg>
        </div>

        {/* Title */}
        <h2 className="taste-survey-completion-title">You're All Set!</h2>

        {/* Subtitle */}
        <p className="taste-survey-completion-subtitle">
          Your taste profile is ready. Get personalized dish suggestions now.
        </p>

        {/* Taste Profile Button */}
        <button className="taste-survey-completion-profile-btn">
          Your Taste Profile
        </button>

        {/* Preferences Section */}
        <div className="taste-survey-completion-preferences">
          <div className="taste-survey-completion-preference">
            <div className="taste-survey-completion-preference-content">
              <label>Cuisine Preference</label>
              <p className="taste-survey-completion-preference-value">
                {getCuisineText(surveyData?.cuisine || 'Not selected')}
              </p>
            </div>
            <div className="taste-survey-completion-dropdown">
              <FontAwesomeIcon icon={faChevronDown} className="taste-survey-completion-edit-icon" />
            </div>
          </div>

          <div className="taste-survey-completion-preference">
            <div className="taste-survey-completion-preference-content">
              <label>Restaurant Preference</label>
              <p className="taste-survey-completion-preference-value">
                {getRestaurantText(surveyData?.restaurant)}
              </p>
            </div>
            <div className="taste-survey-completion-dropdown">
              <FontAwesomeIcon icon={faChevronDown} className="taste-survey-completion-edit-icon" />
            </div>
          </div>

          <div className="taste-survey-completion-preference">
            <div className="taste-survey-completion-preference-content">
              <label>Spice Level</label>
              <p className="taste-survey-completion-preference-value">
                {getSpiceText(surveyData?.spiceLevel || 'Not selected')}
              </p>
            </div>
            <div className="taste-survey-completion-dropdown">
              <FontAwesomeIcon icon={faChevronDown} className="taste-survey-completion-edit-icon" />
            </div>
          </div>

          <div className="taste-survey-completion-preference">
            <div className="taste-survey-completion-preference-content">
              <label>Allergies</label>
              <p className="taste-survey-completion-preference-value">
                {getAllergiesText(surveyData?.allergies)}
              </p>
            </div>
            <div className="taste-survey-completion-dropdown">
              <FontAwesomeIcon icon={faChevronDown} className="taste-survey-completion-edit-icon" />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="taste-survey-completion-actions">
          <button 
            className="taste-survey-completion-suggestions-btn"
            onClick={handleShowSuggestions}
          >
            Show My Suggestions
          </button>
          <button 
            className="taste-survey-completion-edit-btn"
            onClick={onEditPreferences}
          >
            Edit Preferences
          </button>
        </div>
      </div>
      </div>
    </div>
  );
};

export default TasteSurveyCompletion;
