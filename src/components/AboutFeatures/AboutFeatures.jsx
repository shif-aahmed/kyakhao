import React from 'react';
import './AboutFeatures.css';
import frame1 from '../../assets/frame1.png';
import frame2 from '../../assets/frame2.png';
import frame3 from '../../assets/frame3.png';

// Debug: Log to verify imports
console.log('Frame imports:', { frame1, frame2, frame3 });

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
          icon={<img src={frame1} alt="Professional Chef" />}
        />

        <FeatureItem
          title="Delicious Meals"
          description="Mauris rhoncus aenean velit scelerque mauris pellentesque pulvinar."
          icon={<img src={frame2} alt="Delicious Meals" />}
        />

        <FeatureItem
          title="Millions of Customer"
          description="Mauris rhoncus aenean velit scelerque mauris pellentesque pulvinar."
          icon={<img src={frame3} alt="Millions of Customer" />}
        />
      </div>
    </section>
  );
};

export default AboutFeatures;





