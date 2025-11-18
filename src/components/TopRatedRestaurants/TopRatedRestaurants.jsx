import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import './TopRatedRestaurants.css';

const TopRatedRestaurants = () => {
  const navigate = useNavigate();
  const restaurants = [
    {
      id: 1,
      name: "Spice Route Kitchen",
      cuisine: "Indian",
      location: "Downtown",
      rating: 4.8,
      reviews: 1200,
      price: "$25-35",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
      badges: ["Premium", "Trending"],
      tags: ["1.2 km", "family-friendly", "outdoor"]
    },
    {
      id: 2,
      name: "The Italian Table",
      cuisine: "Italian",
      location: "Uptown",
      rating: 4.7,
      reviews: 850,
      price: "$15-25",
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
      badges: ["New"],
      tags: ["0.8 km", "halal", "live kitchen"]
    },
    {
      id: 3,
      name: "Sushi Zen Garden",
      cuisine: "Japanese",
      location: "Coastal Area",
      rating: 4.9,
      reviews: 1500,
      price: "$30-45",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
      badges: ["Premium"],
      tags: ["2.5 km", "outdoor"]
    },
    {
      id: 4,
      name: "Mediterranean Bites",
      cuisine: "Mediterranean",
      location: "Suburbia",
      rating: 4.6,
      reviews: 700,
      price: "$8-15",
      image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop",
      badges: [],
      tags: ["3.1 km", "family-friendly"]
    },
    {
      id: 5,
      name: "Burger Bonanza",
      cuisine: "American",
      location: "City Center",
      rating: 4.5,
      reviews: 950,
      price: "$12-20",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
      badges: ["Trending"],
      tags: ["0.5 km", "family-friendly"]
    },
    {
      id: 6,
      name: "Green Leaf Cafe",
      cuisine: "Vegan",
      location: "Arts Quarter",
      rating: 4.4,
      reviews: 320,
      price: "$8-15",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop",
      badges: ["New"],
      tags: ["0.9 km", "cozy", "wifi"]
    },
    {
      id: 7,
      name: "Spice Route Kitchen",
      cuisine: "Indian",
      location: "Downtown",
      rating: 4.8,
      reviews: 1200,
      price: "$25-35",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
      badges: ["Premium", "Trending"],
      tags: ["1.2 km", "family-friendly", "outdoor"]
    },
    {
      id: 8,
      name: "The Italian Table",
      cuisine: "Italian",
      location: "Uptown",
      rating: 4.7,
      reviews: 850,
      price: "$15-25",
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
      badges: ["New"],
      tags: ["0.8 km", "halal", "live kitchen"]
    },
    {
      id: 9,
      name: "Sushi Zen Garden",
      cuisine: "Japanese",
      location: "Coastal Area",
      rating: 4.9,
      reviews: 1500,
      price: "$30-45",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
      badges: ["Premium"],
      tags: ["2.5 km", "outdoor"]
    },
    {
      id: 10,
      name: "Mediterranean Bites",
      cuisine: "Mediterranean",
      location: "Suburbia",
      rating: 4.6,
      reviews: 700,
      price: "$8-15",
      image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop",
      badges: [],
      tags: ["3.1 km", "family-friendly"]
    },
    {
      id: 11,
      name: "Burger Bonanza",
      cuisine: "American",
      location: "City Center",
      rating: 4.5,
      reviews: 950,
      price: "$12-20",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
      badges: ["Trending"],
      tags: ["0.5 km", "family-friendly"]
    },
    {
      id: 12,
      name: "Green Leaf Cafe",
      cuisine: "Vegan",
      location: "Arts Quarter",
      rating: 4.4,
      reviews: 320,
      price: "$8-15",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop",
      badges: ["New"],
      tags: ["0.9 km", "cozy", "wifi"]
    }
  ];

  return (
    <section className="top-rated-restaurants">
      <div className="container">
        <div className="top-rated-header">
          <h2 className="top-rated-title">Top-Rated Restaurants Near You</h2>
          <a
            href="/"
            className="see-all-link"
            onClick={(e) => {
              e.preventDefault();
              navigate('/', { state: { goToTab: 'Restaurants' } });
            }}
          >
            See All Restaurants
          </a>
        </div>
        
        <div className="restaurants-slider">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="restaurant-card">
              <div className="restaurant-image">
                <img src={restaurant.image} alt={restaurant.name} />
                {restaurant.badges.map((badge, index) => (
                  <div key={index} className={`badge ${badge.toLowerCase().replace(' ', '-')}`}>
                    {badge}
                  </div>
                ))}
              </div>
              <div className="restaurant-info">
                <h3 className="restaurant-name">{restaurant.name}</h3>
                <p className="restaurant-details">{restaurant.cuisine} • {restaurant.location}</p>
                <div className="restaurant-rating">
                  <FontAwesomeIcon icon={faStar} className="star-icon" />
                  <span className="rating-res">{restaurant.rating}</span>
                  <span className="reviews">({restaurant.reviews} reviews)</span>
                </div>
                <p className="price-range">{restaurant.price}</p>
                <div className="restaurant-tags">
                  {restaurant.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="restaurant-actions">
                  <button 
                    className="view-details-btn"
                    onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                  >
                    Details
                  </button>
                  <button 
                    className="reserve-btn"
                    onClick={() => navigate('/reservation')}
                    type="button"
                  >
                    Reserve
                  </button>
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
