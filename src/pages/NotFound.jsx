import React from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFound.css';
import errorImage from '../assets/404.png';
import ReservationCTA from '../components/ReservationCTA/ReservationCTA';

const NotFound = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="not-found-page">
      {/* Hero/Banner Section */}
      <div className="not-found-hero">
        <div className="not-found-hero-background">
          <img 
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80" 
            alt="Kitchen background"
          />
          <div className="not-found-hero-overlay"></div>
        </div>
        <div className="not-found-hero-content">
          <h1 className="not-found-hero-title">404 Error Page</h1>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="not-found-content">
        <div className="not-found-container">
          <div className="not-found-left">
            <h2 className="not-found-oops">Oops!</h2>
            <h3 className="not-found-main-message">
              The Page You Are Cleas Looking For Could Not Be Founds
            </h3>
            <p className="not-found-sub-message">
              The Page You Are Looking is Not Available or Has Been Removed. Try Going to Home Page by Using the Button Below.
            </p>
            <button className="not-found-home-btn" onClick={handleGoHome}>
              GO BACK HOME
            </button>
          </div>
          <div className="not-found-right">
            <img src={errorImage} alt="404 Error" className="not-found-image" />
          </div>
        </div>
      </div>

      {/* Footer CTA Section */}
      <ReservationCTA />
    </div>
  );
};

export default NotFound;

