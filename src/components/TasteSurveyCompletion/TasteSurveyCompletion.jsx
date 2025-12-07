import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './TasteSurveyCompletion.css';
import { getCurrentUser } from '../../services/authService';

// SVG Icons
const ForkKnifeIcon = () => (
  <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.46875 0.65625C6.5 0.78125 7 3.59375 7 4.65625C7 6.3125 6.125 7.46875 4.84375 7.9375L5.25 15.375C5.25 15.8125 4.90625 16.1562 4.5 16.1562H2.5C2.0625 16.1562 1.71875 15.8125 1.75 15.375L2.125 7.9375C0.84375 7.46875 0 6.3125 0 4.65625C0 3.59375 0.46875 0.78125 0.5 0.65625C0.59375 0 1.90625 0 2 0.6875V5.09375C2.03125 5.1875 2.46875 5.1875 2.5 5.09375C2.53125 4.3125 2.71875 0.75 2.75 0.65625C2.84375 0 4.125 0 4.21875 0.65625C4.25 0.75 4.4375 4.3125 4.46875 5.09375C4.5 5.1875 4.9375 5.1875 4.96875 5.09375V0.6875C5.0625 0 6.375 0 6.46875 0.65625ZM10.2188 9.5625C5.3125 5.75 9.65625 0.15625 12.25 0.15625C12.6562 0.15625 13 0.5 13 0.90625V15.4062C13 15.8438 12.6562 16.1562 12.25 16.1562H10.5C10.0625 16.1562 9.6875 15.7812 9.75 15.3438L10.2188 9.5625Z" fill="white"/>
  </svg>
);

const TargetIcon = () => (
  <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 0.25C14.25 0.25 17.75 3.75 17.75 8C17.75 12.2812 14.25 15.75 10 15.75C5.71875 15.75 2.25 12.2812 2.25 8C2.25 3.75 5.71875 0.25 10 0.25ZM10 13.75C13.1562 13.75 15.75 11.1875 15.75 8C15.75 4.84375 13.1562 2.25 10 2.25C6.8125 2.25 4.25 4.84375 4.25 8C4.25 11.1875 6.8125 13.75 10 13.75ZM10 4C12.1875 4 14 5.8125 14 8C14 10.2188 12.1875 12 10 12C7.78125 12 6 10.2188 6 8C6 5.8125 7.78125 4 10 4ZM10 10C11.0938 10 12 9.125 12 8C12 6.90625 11.0938 6 10 6C8.875 6 8 6.90625 8 8C8 9.125 8.875 10 10 10Z" fill="#438FF3"/>
  </svg>
);

const BrainIcon = () => (
  <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.5 0C7.59375 0 8.5 0.90625 8.5 2V13.75C8.5 15 7.46875 16 6.25 16C5.25 16 4.40625 15.375 4.125 14.4688C4 14.5 3.875 14.5 3.75 14.5C2.5 14.5 1.5 13.5 1.5 12.25C1.5 12.125 1.5 11.9688 1.53125 11.8125C0.625 11.4375 0 10.5625 0 9.5C0 8.59375 0.5 7.78125 1.25 7.34375C1.09375 7.03125 1 6.65625 1 6.25C1 5.21875 1.625 4.3125 2.53125 3.9375C2.5 3.8125 2.5 3.65625 2.5 3.5C2.5 2.40625 3.375 1.5 4.5 1.5C4.5 1.5 4.53125 1.53125 4.5625 1.53125C4.78125 0.65625 5.5625 0 6.5 0ZM18 9.5C18 10.5625 17.3438 11.4375 16.4375 11.8125C16.4688 11.9688 16.5 12.125 16.5 12.25C16.5 13.5 15.4688 14.5 14.25 14.5C14.0938 14.5 13.9688 14.5 13.875 14.4688C13.5625 15.375 12.7188 16 11.75 16C10.5 16 9.5 15 9.5 13.75V2C9.5 0.90625 10.375 0 11.5 0C12.4062 0 13.1875 0.65625 13.4062 1.53125C13.4375 1.53125 13.4688 1.5 13.5 1.5C14.5938 1.5 15.5 2.40625 15.5 3.5C15.5 3.65625 15.4688 3.8125 15.4375 3.9375C16.3438 4.3125 17 5.21875 17 6.25C17 6.65625 16.875 7.03125 16.7188 7.34375C17.4688 7.78125 18 8.59375 18 9.5Z" fill="#5F6368"/>
  </svg>
);

const TasteSurveyCompletion = ({ isOpen, onClose, onViewSuggestions, onEditPreferences, surveyData }) => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');

  // Fetch user name
  useEffect(() => {
    const fetchUserName = async () => {
      try {
        const result = await getCurrentUser();
        if (result.success && result.data) {
          const name = result.data.name || result.data.fullName || result.data.full_name || '';
          setUserName(name);
        } else {
          // Fallback to sessionStorage
          try {
            const storedUserData = sessionStorage.getItem('userData');
            if (storedUserData) {
              const userData = JSON.parse(storedUserData);
              const name = userData.name || userData.fullName || userData.full_name || '';
              setUserName(name);
            }
          } catch (e) {
            console.error('Error parsing stored user data:', e);
          }
        }
      } catch (err) {
        console.error('Error fetching user name:', err);
        // Fallback to sessionStorage
        try {
          const storedUserData = sessionStorage.getItem('userData');
          if (storedUserData) {
            const userData = JSON.parse(storedUserData);
            const name = userData.name || userData.fullName || userData.full_name || '';
            setUserName(name);
          }
        } catch (e) {
          console.error('Error parsing stored user data:', e);
        }
      }
    };

    if (isOpen) {
      fetchUserName();
    }
  }, [isOpen]);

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

  const handleWhatShouldIEat = () => {
    onClose();
    try { 
      sessionStorage.setItem('didSkipTasteSurvey', '1');
      sessionStorage.setItem('hasSubscription', '1');
      localStorage.setItem('hasSubscription', '1');
    } catch {}
    navigate('/ai-picks', { replace: true });
  };

  const handleAIFoodFinder = () => {
    onClose();
    try { 
      sessionStorage.setItem('didSkipTasteSurvey', '1');
      sessionStorage.setItem('hasSubscription', '1');
      localStorage.setItem('hasSubscription', '1');
    } catch {}
    navigate('/ai-picks', { replace: true });
  };

  const handleMyFoodProfile = () => {
    onClose();
    if (onEditPreferences) {
      onEditPreferences();
    }
  };

  if (!isOpen) return null;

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

          {/* Greeting with Name */}
          <div className="taste-survey-completion-greeting">
            <span className="taste-survey-completion-wave">👋</span>
            <span className="taste-survey-completion-hello">Hello {userName || 'there'}</span>
          </div>

          {/* Main Message */}
          <h2 className="taste-survey-completion-title">Your taste profile is ready!</h2>

          {/* Action Buttons */}
          <div className="taste-survey-completion-actions">
            <button 
              className="taste-survey-completion-what-should-i-eat-btn"
              onClick={handleWhatShouldIEat}
            >
              <span className="taste-survey-completion-btn-icon">
                <ForkKnifeIcon />
              </span>
              <span>What Should I Eat Today?</span>
            </button>

            <button 
              className="taste-survey-completion-ai-food-finder-btn"
              onClick={handleAIFoodFinder}
            >
              <span className="taste-survey-completion-btn-icon">
                <TargetIcon />
              </span>
              <span>AI Food Finder</span>
            </button>

            <button 
              className="taste-survey-completion-my-food-profile-btn"
              onClick={handleMyFoodProfile}
            >
              <span className="taste-survey-completion-btn-icon">
                <BrainIcon />
              </span>
              <span>My Food Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TasteSurveyCompletion;
