import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TopRatedRestaurants.css';

const TopRatedRestaurants = ({ setActiveTab }) => {
  const navigate = useNavigate();
  const restaurants = [
    {
      id: 1,
      name: "The Golden Spoon",
      cuisine: "Italian",
      rating: "4.8 (3.3k+ reviews)",
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      name: "Spice Route",
      cuisine: "Indian",
      rating: "4.5 (850 reviews)",
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Ocean Delight",
      cuisine: "Seafood",
      rating: "4.7 (1.5k+ reviews)",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      name: "Green Oasis",
      cuisine: "Vegan",
      rating: "4.6 (700 reviews)",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop"
    },
    {
      id: 5,
      name: "Burger Palace",
      cuisine: "American",
      rating: "4.3 (950 reviews)",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop"
    },
    {
      id: 6,
      name: "Sushi Master",
      cuisine: "Japanese",
      rating: "4.9 (1.8k+ reviews)",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop"
    }
  ];

  return (
    <section className="top-rated-restaurants">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Top-Rated Restaurants Near You</h2>
          <a href="#" className="see-all-link" onClick={(e) => { e.preventDefault(); setActiveTab('Restaurants'); }}>See All Restaurants</a>
        </div>
        
        <div className="restaurants-grid">
          {restaurants.map((restaurant) => (
            <div 
              key={restaurant.id} 
              className="restaurant-card"
              onClick={() => navigate(`/restaurant/${restaurant.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <div className="restaurant-image">
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                />
              </div>
              <div className="restaurant-info">
                <h3 className="restaurant-name">{restaurant.name}</h3>
                <p className="restaurant-cuisine">{restaurant.cuisine}</p>
                <div className="restaurant-rating">
                  <span className="star">★</span>
                  <span className="rating-text">{restaurant.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopRatedRestaurants;
