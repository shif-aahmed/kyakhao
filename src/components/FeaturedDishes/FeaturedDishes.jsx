import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getFeaturedDishes } from "../../api";
import "../ExploreOurFood/ExploreOurFood.css";

const FeaturedDishes = () => {
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);
  const [dishesLoading, setDishesLoading] = useState(true);
  const [dishesError, setDishesError] = useState(null);

  // Fetch featured dishes from API
  useEffect(() => {
    const fetchFeaturedDishes = async () => {
      try {
        setDishesLoading(true);
        setDishesError(null);
        
        const data = await getFeaturedDishes(10);
        
        // Handle different response formats
        let dishesData = [];
        
        if (typeof data === 'string') {
          try {
            dishesData = JSON.parse(data);
          } catch (e) {
            dishesData = [];
          }
        } else if (Array.isArray(data)) {
          dishesData = data;
        } else if (data && Array.isArray(data.items)) {
          dishesData = data.items;
        } else if (data && Array.isArray(data.dishes)) {
          dishesData = data.dishes;
        } else if (data && data.data && Array.isArray(data.data)) {
          dishesData = data.data;
        } else {
          dishesData = [];
        }
        
        // Map API response to component format
        const mappedDishes = dishesData.map((dish) => ({
          id: dish.id || dish.dish_id,
          title: dish.name || dish.title || dish.dish_name || 'Unknown Dish',
          description: dish.description || dish.details || 'Taste something special',
          image: dish.image || dish.image_url || dish.photo || 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80',
          rating: dish.rating || dish.average_rating || 0,
          reviews: dish.review_count || dish.reviews || 0,
          price: dish.price || 0,
          restaurant: dish.restaurant?.name || dish.restaurant_name || null
        }));
        
        setDishes(mappedDishes);
      } catch (err) {
        console.error('Error fetching featured dishes:', err);
        setDishesError(err.message || 'Failed to load featured dishes');
        setDishes([]);
      } finally {
        setDishesLoading(false);
      }
    };

    fetchFeaturedDishes();
  }, []);

  const sliderRef = useRef(null);

  React.useEffect(() => {
    const interval = setInterval(() => {
      if (sliderRef.current) {
        sliderRef.current.scrollBy({ left: 320, behavior: "smooth" });
        if (
          sliderRef.current.scrollLeft + sliderRef.current.offsetWidth >=
          sliderRef.current.scrollWidth
        ) {
          sliderRef.current.scrollTo({ left: 0, behavior: "smooth" });
        }
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="explore-our-food-section">
      <div className="explore-food-container">
        <h2 className="explore-food-title">Featured Dishes</h2>

        {dishesLoading && (
          <div className="featured-dishes-loading">Loading featured dishes...</div>
        )}
        {dishesError && (
          <div className="featured-dishes-error">Error: {dishesError}</div>
        )}
        {!dishesLoading && !dishesError && dishes.length === 0 && (
          <div className="featured-dishes-empty">No featured dishes available</div>
        )}
        {!dishesLoading && !dishesError && dishes.length > 0 && (
          <div className="explore-food-slider" ref={sliderRef}>
            {dishes.map((dish) => (
              <div 
                key={dish.id} 
                className="explore-food-card"
                onClick={() => navigate(`/dish/${dish.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <div className="explore-food-image-container">
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="explore-food-image"
                  />
                </div>
                <div className="explore-food-content">
                  <h3 className="explore-food-card-title">{dish.title}</h3>
                  <p className="explore-food-description">
                    {dish.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedDishes;

