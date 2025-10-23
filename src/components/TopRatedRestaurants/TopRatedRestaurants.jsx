import React from 'react';
<<<<<<< HEAD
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
=======
import './TopRatedRestaurants.css';

const TopRatedRestaurants = ({ setActiveTab }) => {
  const restaurants = [
    {
      id: 1,
      name: "Spice Route Kitchen",
      cuisine: "Indian, Mughlai",
      rating: "4.8 (1k+ reviews)",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      name: "The Italian Table",
      cuisine: "Italian, European",
      rating: "4.7 (1k+ reviews)",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 3,
      name: "Sushi Zen Garden",
      cuisine: "Japanese, Asian",
      rating: "4.9 (1k+ reviews)",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 4,
      name: "Mediterranean Bites",
      cuisine: "Mediterranean, Greek",
      rating: "4.6 (1k+ reviews)",
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 5,
      name: "Burger Bonanza",
      cuisine: "American, Fast Food",
      rating: "4.5 (1k+ reviews)",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 6,
      name: "Green Leaf Cafe",
      cuisine: "Healthy, Vegan",
      rating: "4.8 (1k+ reviews)",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
>>>>>>> temp-backup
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
<<<<<<< HEAD
            <div 
              key={restaurant.id} 
              className="restaurant-card"
              onClick={() => navigate(`/restaurant/${restaurant.id}`)}
              style={{ cursor: 'pointer' }}
            >
=======
            <div key={restaurant.id} className="restaurant-card">
>>>>>>> temp-backup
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
