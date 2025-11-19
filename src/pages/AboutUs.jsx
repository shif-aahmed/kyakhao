import React from 'react';
import AboutHeroBanner from '../components/AboutHeroBanner/AboutHeroBanner';
import AboutRestaurant from '../components/AboutRestaurant/AboutRestaurant';
import AboutFeatures from '../components/AboutFeatures/AboutFeatures';
import AboutReservation from '../components/AboutReservation/AboutReservation';

const AboutUs = () => {
  return (
    <div className="about-page">
      <AboutHeroBanner />
      <AboutRestaurant />
      <AboutFeatures />
      <AboutReservation />
    </div>
  );
};

export default AboutUs;
