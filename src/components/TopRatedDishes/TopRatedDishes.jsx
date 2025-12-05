import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getTopRatedDishes } from "../../api";
import "../ExploreOurFood/ExploreOurFood.css";

const TopRatedDishes = () => {
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);
  const [dishesLoading, setDishesLoading] = useState(true);
  const [dishesError, setDishesError] = useState(null);

  // Fetch top-rated dishes from API
  useEffect(() => {
    const fetchTopRatedDishes = async () => {
      try {
        setDishesLoading(true);
        setDishesError(null);
        
        const data = await getTopRatedDishes(10);
        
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
          description: dish.description || dish.details || 'Discover fresh flavors',
          image: dish.image || dish.image_url || dish.photo || null
        }));
        
        setDishes(mappedDishes);
      } catch (err) {
        console.error('Error fetching top-rated dishes:', err);
        setDishesError(err.message || 'Failed to load top-rated dishes');
        setDishes([]);
      } finally {
        setDishesLoading(false);
      }
    };

    fetchTopRatedDishes();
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
        <h2 className="explore-food-title">Top Rated Dishes</h2>

        {dishesLoading && (
          <div className="top-rated-dishes-loading">Loading top-rated dishes...</div>
        )}
        {dishesError && (
          <div className="top-rated-dishes-error">Error: {dishesError}</div>
        )}
        {!dishesLoading && !dishesError && dishes.length === 0 && (
          <div className="top-rated-dishes-empty">No top-rated dishes available</div>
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

export default TopRatedDishes;

