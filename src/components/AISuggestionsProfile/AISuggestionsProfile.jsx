import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faClock, faMapMarkerAlt, faDollarSign, faPepperHot, faBolt, faUtensils } from '@fortawesome/free-solid-svg-icons';
import './AISuggestionsProfile.css';

const AISuggestionsProfile = () => {
  const navigate = useNavigate();

  const suggestions = [
    {
      id: 1,
      title: "Spicy Chicken Biryani",
      restaurant: "Lahore Spice",
      rating: 4.7,
      reviews: 245,
      tags: [
        { icon: faPepperHot, text: "Medium Spice" },
        { icon: faBolt, text: "High Protein" }
      ],
      prepTime: "Ready in 20 min",
      description: "AI predicts you'll love the rich flavor and quick delivery based on recent preferences.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Vegetable Lasagna",
      restaurant: "Pasta Paradise",
      rating: 4.5,
      reviews: 180,
      tags: [
        { icon: "leaf", text: "Vegetarian" },
        { icon: "chef", text: "Comfort Food" }
      ],
      prepTime: "Ready in 25 min",
      description: "This hearty option is perfect for a comforting meal, aligning with your past comfort food orders.",
      image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Grilled Salmon with Asparagus",
      restaurant: "Ocean Fresh",
      rating: 4.8,
      reviews: 310,
      tags: [
        { icon: faBolt, text: "High Protein" },
        { icon: faPepperHot, text: "Mild Spice" }
      ],
      prepTime: "Ready in 30 min",
      description: "A healthier, gourmet choice that matches your higher-budget preferences and top-rated restaurants.",
      image: "https://images.unsplash.com/photo-1614627293113-e7e68163d958?w=400&h=300&fit=crop"
    }
  ];

  const renderTagIcon = (tag) => {
    if (tag.icon === "leaf") {
      return <span className="tag-icon-leaf">🌿</span>;
    } else if (tag.icon === "chef") {
      return <span className="tag-icon-chef">👨‍🍳</span>;
    } else {
      return <FontAwesomeIcon icon={tag.icon} className="tag-icon" />;
    }
  };

  return (
    <div className="ai-suggestions-profile">
      <div className="ai-suggestions-profile-container">
        <div className="ai-suggestions-profile-header">
          <h2 className="ai-suggestions-profile-title">AI Suggestions Based on Your Profile</h2>
          <p className="ai-suggestions-profile-subtitle">
            AI analyzed your past orders, price range, time of day, and review trends in your area.
          </p>
        </div>

        <div className="ai-suggestions-profile-banner">
          <div className="profile-banner-item">
            <FontAwesomeIcon icon={faClock} className="profile-banner-icon" />
            <span>Current Time: Lunch</span>
          </div>
          <div className="profile-banner-item">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="profile-banner-icon" />
            <span>Location: DHA Phase 6</span>
          </div>
          <div className="profile-banner-item">
            <FontAwesomeIcon icon={faDollarSign} className="profile-banner-icon" />
            <span>Budget: Rs. 800-2000</span>
          </div>
          <div className="profile-banner-item">
            <FontAwesomeIcon icon={faPepperHot} className="profile-banner-icon" />
            <span>Spice Level: Medium</span>
          </div>
          <div className="profile-banner-item">
            <FontAwesomeIcon icon={faBolt} className="profile-banner-icon" />
            <span>Calories: ~650-850 kcal</span>
          </div>
          <div className="profile-banner-item">
            <FontAwesomeIcon icon={faUtensils} className="profile-banner-icon" />
            <span>Mood Detected: Comfort + Quick Meal</span>
          </div>
        </div>

        <div className="ai-suggestions-cards">
          {suggestions.map((suggestion) => (
            <div key={suggestion.id} className="ai-suggestion-card">
              <div className="ai-suggestion-card-image">
                <img src={suggestion.image} alt={suggestion.title} />
              </div>
              <div className="ai-suggestion-card-content">
                <h3 className="ai-suggestion-card-title">{suggestion.title}</h3>
                <p className="ai-suggestion-card-restaurant">{suggestion.restaurant}</p>
                <div className="ai-suggestion-card-rating">
                  <FontAwesomeIcon icon={faStar} className="ai-suggestion-star" />
                  <span className="ai-suggestion-rating-value">{suggestion.rating}</span>
                  <span className="ai-suggestion-reviews">({suggestion.reviews} reviews)</span>
                </div>
                <div className="ai-suggestion-card-tags">
                  {suggestion.tags && suggestion.tags.map((tag, index) => (
                    <span key={index} className="ai-suggestion-tag">
                      {renderTagIcon(tag)}
                      <span>{tag.text}</span>
                    </span>
                  ))}
                </div>
                <div className="ai-suggestion-card-prep-time">
                  <FontAwesomeIcon icon={faClock} className="prep-time-icon" />
                  <span>{suggestion.prepTime}</span>
                </div>
                <p className="ai-suggestion-card-description">{suggestion.description}</p>
                <button
                  className="ai-suggestion-view-detail-btn"
                  onClick={() => navigate('/recipe', {
                    state: {
                      recipe: {
                        title: suggestion.title,
                        image: suggestion.image,
                      }
                    }
                  })}
                >
                  View Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AISuggestionsProfile;

