import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../ExploreOurFood/ExploreOurFood.css";

const TopRatedDishes = () => {
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);
  const [dishesLoading, setDishesLoading] = useState(true);
  const [dishesError, setDishesError] = useState(null);

  // Mock data instead of API
  useEffect(() => {
    try {
      setDishesLoading(true);
      setDishesError(null);

      const mockDishes = [
        {
          id: 1,
          title: "Margherita Pizza",
          description: "Classic Italian pizza with fresh mozzarella and basil",
          image:
            "https://images.unsplash.com/photo-1601924582975-7e6a3d8cf4a7?w=400&h=300&fit=crop"
        },
        {
          id: 2,
          title: "Sushi Platter",
          description: "Assorted sushi rolls with fresh seafood",
          image:
            "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop"
        },
        {
          id: 3,
          title: "Grilled Burger",
          description: "Juicy grilled beef burger with cheese and lettuce",
          image:
            "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop"
        },
        {
          id: 4,
          title: "Pasta Alfredo",
          description: "Creamy Alfredo pasta with parmesan cheese",
          image:
            "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop"
        },
        {
          id: 5,
          title: "Chicken Biryani",
          description: "Aromatic basmati rice with spiced chicken",
          image:
            "https://images.unsplash.com/photo-1604908176997-4311b3e2b0d1?w=400&h=300&fit=crop"
        },
        {
          id: 6,
          title: "Tacos",
          description: "Mexican tacos with beef, salsa and cheese",
          image:
            "https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=400&h=300&fit=crop"
        }
      ];

      setDishes(mockDishes);
    } catch (err) {
      setDishesError("Failed to load top-rated dishes");
      setDishes([]);
    } finally {
      setDishesLoading(false);
    }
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
                style={{ cursor: "pointer" }}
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
                  <p className="explore-food-description">{dish.description}</p>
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