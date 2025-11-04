import React from 'react';
import './AboutFeatures.css';

const FeatureItem = ({ icon, title, description }) => (
  <div className="about-features-item">
    <div className="about-features-icon">{icon}</div>
    <div className="about-features-text">
      <h3 className="about-features-title">{title}</h3>
      <p className="about-features-desc">{description}</p>
    </div>
  </div>
);

const AboutFeatures = () => {
  return (
    <section className="about-features-section">
      <div className="about-features-container">
        <FeatureItem
          title="Professional Chef"
          description="Mauris rhoncus aenean velit scelerque mauris pellentesque pulvinar."
          icon={
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="42" height="42" rx="10" stroke="#F97316" strokeWidth="2"/>
              <path d="M15 24h14m-12 3h10M14 20a4 4 0 1 1 0-8 5 5 0 0 1 10 0 4 4 0 1 1 0 8" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        />

        <FeatureItem
          title="Delicious Meals"
          description="Mauris rhoncus aenean velit scelerque mauris pellentesque pulvinar."
          icon={
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="42" height="42" rx="10" stroke="#F97316" strokeWidth="2"/>
              <path d="M14 27c4-4 12-4 16 0M22 17c2 0 4 2 4 4s-2 4-4 4-4-2-4-4 2-4 4-4Z" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        />

        <FeatureItem
          title="Millions of Customer"
          description="Mauris rhoncus aenean velit scelerque mauris pellentesque pulvinar."
          icon={
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="42" height="42" rx="10" stroke="#F97316" strokeWidth="2"/>
              <path d="M22 14v4m0 8v4m-8-8h4m8 0h4m-10.5-5.5.5.5m6 6 .5.5m0-7-.5.5m-6 6-.5.5" stroke="#F97316" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          }
        />
      </div>
    </section>
  );
};

export default AboutFeatures;





