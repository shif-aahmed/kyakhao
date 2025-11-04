import React from 'react';
import './AboutRestaurant.css';

const AboutRestaurant = () => {
  return (
    <section className="about-restaurant-section">
      <div className="about-restaurant-container">
        <div className="about-restaurant-left">
          <div className="about-restaurant-image-main">
            <img
              src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=2000&auto=format&fit=crop"
              alt="Seafood platter with wine"
            />
          </div>
        </div>

        <div className="about-restaurant-right">
          <p className="about-restaurant-kicker">QUALITY SERVICE</p>

          <h2 className="about-restaurant-title">
            About Our <span>Restaurant</span>
          </h2>

          <p className="about-restaurant-description">
            where tradition meets taste. We bring authentic ingredients and heartfelt hospitality to your table.
            Whether your meal or a special occasion, we make every moment memorable.
          </p>

          <div className="about-restaurant-hours">
            <h3 className="about-restaurant-hours-title">Opening Hours</h3>
            <p className="about-restaurant-hours-note">
              meets taste. We bring authentic area flavors fresh ingredients, heartfelt.
            </p>
            <div className="about-restaurant-hours-rows">
              <div className="about-restaurant-hours-row">
                <span className="about-restaurant-hours-day">Mon-Fri:</span>
                <span className="about-restaurant-hours-time">9 AM – 22 PM</span>
              </div>
              <div className="about-restaurant-hours-row">
                <span className="about-restaurant-hours-day">Saturday:</span>
                <span className="about-restaurant-hours-time">9 AM – 23 PM</span>
              </div>
            </div>
          </div>

          <div className="about-restaurant-actions">
            <button className="about-restaurant-cta" type="button">CONTACT WITH US</button>
          </div>

          <div className="about-restaurant-image-side">
            <img
              src="https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop"
              alt="Gourmet dish closeup"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutRestaurant;





