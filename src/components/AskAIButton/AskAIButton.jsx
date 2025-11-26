import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './AskAIButton.css';

const AskAIButton = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleAskAIClick = () => {
    // Save current path for redirect after sign in
    try {
      sessionStorage.setItem('tasteOriginPath', location.pathname);
    } catch {
      // ignore storage errors
    }

    // Navigate to AI picks - the AIPicks page will handle the same flow:
    // - Check if signed in, show PersonalizeModal if not
    // - Check subscription, navigate to pricing if no subscription
    // - Show TasteSurveyModal if needed, or show AI Picks content
    navigate('/ai-picks', { replace: true });
  };

  // Don't show on certain pages
  const hideOnPages = ['/signin', '/join-now', '/payment-setup', '/forgot-password', '/ai-picks'];
  if (hideOnPages.includes(location.pathname)) {
    return null;
  }

  return (
    <button className="ask-ai-button" onClick={handleAskAIClick} aria-label="Ask AI">
      <div className="ask-ai-stars">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 0L9.79611 5.52786L15.6085 5.52786L10.9062 8.94427L12.7023 14.4721L8 11.0557L3.29772 14.4721L5.09383 8.94427L0.391548 5.52786L6.20389 5.52786L8 0Z" fill="white"/>
        </svg>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '2px' }}>
          <path d="M6 0L7.34708 4.14589L11.7064 4.14589L8.17966 6.70821L9.52674 10.8541L6 8.29179L2.47326 10.8541L3.82034 6.70821L0.293617 4.14589L4.65292 4.14589L6 0Z" fill="white"/>
        </svg>
      </div>
      <span className="ask-ai-text">Ask AI</span>
    </button>
  );
};

export default AskAIButton;

