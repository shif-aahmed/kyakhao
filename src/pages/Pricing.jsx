import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Pricing.css';

const includedIcon = (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M6 10.5L8.5 13L14 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const excludedIcon = (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M6.5 6.5L13.5 13.5M13.5 6.5L6.5 13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

function Pricing() {
  const navigate = useNavigate();

  const plans = [
    {
      id: 'free',
      name: 'Free Plan',
      priceLabel: 'Free',
      priceNote: '',
      description: 'Explore Basic Dishes',
      features: [
        { text: 'Explore Basic Dishes', included: true },
        { text: 'Standard Dish Details', included: true },
        { text: 'Limited AI Suggestions', included: true },
        { text: 'Table Reservation Access', included: false },
        { text: 'Restaurant Deals & Rewards', included: false },
      ],
      cta: 'Get Started',
      variant: 'free',
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      priceLabel: '$2.99',
      priceNote: '/month',
      description: 'Unlimited Food Discovery',
      features: [
        { text: 'Unlimited Food Discovery', included: true },
        { text: 'Full AI Food Suggestions', included: true },
        { text: 'Exclusive Dining Benefits', included: true },
        { text: 'Reserve Premium Tables', included: true },
        { text: 'FoodPanda Perks Included', included: true },
      ],
      cta: 'Upgrade Now',
      variant: 'premium',
      badge: 'Most Loved',
    },
  ];

  const handleSelectPlan = (planName) => {
    navigate('/payment-setup', { state: { plan: planName } });
  };

  return (
    <div className="pricing-page">
      <div className="pricing-header">
        <h1 className="pricing-title">Choose Your Experience</h1>
        <p className="pricing-subtitle">
          Unlock personalized recommendations, rewards & exclusive offers.
        </p>
        <button className="pricing-cta-btn">Based on your taste profile</button>
      </div>

      <div className="plans-grid">
        {plans.map((plan) => (
          <div key={plan.id} className={`plan-card plan-card--${plan.variant}`}>
            {plan.variant === 'premium' && (
              <div className="plan-card-star" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M12 3.5L14.4721 8.50557L20 9.32705L16 13.1667L16.9443 18.5L12 15.9111L7.05573 18.5L8 13.1667L4 9.32705L9.52786 8.50557L12 3.5Z"
                    stroke="#fff"
                    strokeWidth="1.6"
                    fill="none"
                  />
                </svg>
              </div>
            )}

            <div className="plan-card-body">
              <p className="plan-name">{plan.name}</p>
              <div className="plan-price">
                <span className="plan-price-amount">{plan.priceLabel}</span>
                {plan.priceNote && <span className="plan-price-note">{plan.priceNote}</span>}
              </div>

              <ul className="plan-features">
                {plan.features.map((feature) => (
                  <li
                    key={feature.text}
                    className={`plan-feature ${feature.included ? 'included' : 'excluded'}`}
                  >
                    <span className="feature-icon">
                      {feature.included ? includedIcon : excludedIcon}
                    </span>
                    <span>{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              className={`plan-cta plan-cta--${plan.variant}`}
              onClick={() => handleSelectPlan(plan.name)}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="plan-footnotes">
        <p>All plans include foodie chat help anytime and come with a 30-day satisfaction assurance. Offers may adjust over time.</p>
        <p>You can change your plan anytime.</p>
      </div>
    </div>
  );
}

export default Pricing;
