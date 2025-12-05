import React from 'react';
import './PrivacyPolicyHeroBanner.css';

const PrivacyPolicyHeroBanner = () => {
  return (
    <div className="privacy-hero-banner">
      <div className="privacy-hero-background">
        <img 
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80" 
          alt="Kitchen background"
        />
        <div className="privacy-hero-overlay"></div>
      </div>

      <div className="privacy-hero-content">
        <div className="privacy-hero-text">
          <h1 className="privacy-hero-heading">
            Privacy Policy
          </h1>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyHeroBanner;

