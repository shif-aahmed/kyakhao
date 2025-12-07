import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AboutRestaurant.css';
import about1 from '../../assets/about1.png';
import about2 from '../../assets/about2.png';
import aboutIcon from '../../assets/about-icon.png';

const AboutRestaurant = () => {
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate('/contact');
  };

  return (
    <section className="about-restaurant-section">
      <div className="about-restaurant-sidebar"></div>
      <div className="about-restaurant-main-content">
        <div className="about-restaurant-container">
          <div className="about-restaurant-left">
            <div className="about-restaurant-image-main">
              <img
                src={about1}
                alt="Seafood platter with wine"
              />
            </div>
          </div>

          <div className="about-restaurant-right">
            <div className="about-restaurant-icon">
              <img src={aboutIcon} alt="Restaurant icon" />
            </div>

            <p className="about-restaurant-kicker">QUALITY SERVICE</p>

            <h2 className="about-restaurant-title">
              About Our Restaurant
            </h2>

            <p className="about-restaurant-description">
              where tradition meets taste. We bring authentic ingredients and heartfelt hospitality to your table.
              Whether you're meal or a special occasion, we make every moment memorable.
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
              <button className="about-restaurant-cta" type="button" onClick={handleContactClick}>CONTACT WITH US</button>
            </div>

            <div className="about-restaurant-image-side">
              <img
                src={about2}
                alt="Gourmet dish closeup"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutRestaurant;





