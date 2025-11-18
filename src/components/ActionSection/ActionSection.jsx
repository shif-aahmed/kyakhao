import React from 'react';
import { Link } from 'react-router-dom';
import './ActionSection.css';

const ActionSection = () => {
  return (
    <div className="action-section">
      {/* Left Section - AI Suggestions */}
      <div className="action-section-left">
        <h2 className="action-section-title">AI Suggestions for You!</h2>
        <Link to="/ai-picks" className="action-button-red">
          View AI Suggestions
        </Link>
      </div>

      {/* Right Section - Reserve Table */}
      <div className="action-section-right">
        <h2 className="action-section-title">Reserve a Premium Table</h2>
        <Link to="/reservation" className="action-button-white">
          Reserve Now
        </Link>
      </div>
    </div>
  );
};

export default ActionSection;

