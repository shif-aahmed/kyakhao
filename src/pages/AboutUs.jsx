import React from 'react';
import AboutHeroBanner from '../components/AboutHeroBanner/AboutHeroBanner';
import AboutRestaurant from '../components/AboutRestaurant/AboutRestaurant';
import AboutFeatures from '../components/AboutFeatures/AboutFeatures';

const AboutUs = () => {
  return (
    <div className="about-page">
      <AboutHeroBanner />
      <AboutRestaurant />
      <AboutFeatures />
      <div style={{maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'Inter, sans-serif'}}>
        <h2 style={{margin: '0 0 0.75rem 0', color: '#111827', fontSize: '1.75rem'}}>Our Story</h2>
        <p style={{color: '#4B5563', lineHeight: 1.7}}>
          We’re passionate about helping people discover amazing fusion dishes, find great restaurants, and share their culinary creativity with the world.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
