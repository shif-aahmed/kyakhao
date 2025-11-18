import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FoodCard.css';

const FoodCard = ({ item, onAddToCart }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    console.log('Card clicked, navigating to:', `/dish/${item.id}`);
    navigate(`/dish/${item.id}`);
  };

  const renderStars = (rating) => {
    const stars = [];
    // Always show 5 filled stars (as per image design)
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} className="star filled">★</span>
      );
    }
    return stars;
  };

  const calories = item.calories || 520;
  const reviews = item.reviews || 52;

  return (
    <div className="food-card" onClick={handleCardClick}>
      <div className="food-image">
        <img src={item.image} alt={item.title} />
      </div>
      
      <div className="food-content">
        <div className="food-title-row">
          <h3 className="food-title">{item.title}</h3>
          <span className="food-calories">{calories} kcal</span>
        </div>
        
        <p className="food-description">{item.description}</p>
        
          <div className="rating-section-card">
            <span className="rating-value">{item.rating}</span>
          <div className="rating-stars">
            {renderStars(item.rating)}
          </div>
          <span className="reviews-count">({reviews} reviews)</span>
        </div>
        
        <div className="food-tags">
          {item.tags.map((tag, index) => (
            <span key={index} className="food-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="price-section">
          <span className="price-range">${item.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
