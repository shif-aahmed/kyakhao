import React from 'react';
import './AboutHeroBanner.css';

const AboutHeroBanner = () => {
  return (
    <div className="explore-hero-banner">
      <div className="explore-hero-background">
        <img 
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Food background"
        />
        <div className="explore-hero-overlay"></div>
      </div>

      <div className="explore-hero-content">
        <div className="explore-hero-text">
          <h1 className="explore-hero-heading">About Us</h1>
        </div>
      </div>
    </div>
  );
};

export default AboutHeroBanner;
