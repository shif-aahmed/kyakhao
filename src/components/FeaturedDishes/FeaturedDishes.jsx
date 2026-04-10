import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../ExploreOurFood/ExploreOurFood.css";

const FeaturedDishes = () => {
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);
  const [dishesLoading, setDishesLoading] = useState(true);
  const [dishesError, setDishesError] = useState(null);

  useEffect(() => {
    try {
      setDishesLoading(true);
      setDishesError(null);

      const localDishes = [
        {
          id: 1,
          title: "Margherita Pizza",
          description: "Classic pizza with fresh mozzarella and basil.",
          image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500&q=80",
          rating: 4.5,
          reviews: 120,
          price: 12,
          restaurant: "Pizza House"
        },
        {
          id: 2,
          title: "Butter Chicken",
          description: "Creamy tomato-based curry with tender chicken.",
          image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&q=80",
          rating: 4.7,
          reviews: 200,
          price: 14,
          restaurant: "Spice Kitchen"
        },
        {
          id: 3,
          title: "Sushi Platter",
          description: "Fresh sushi selection with salmon and tuna.",
          image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80",
          rating: 4.8,
          reviews: 150,
          price: 18,
          restaurant: "Tokyo Sushi"
        },
        {
          id: 4,
          title: "Ramen Bowl",
          description: "Rich broth ramen with noodles and soft egg.",
          image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=500&q=80",
          rating: 4.6,
          reviews: 95,
          price: 13,
          restaurant: "Ramen Bar"
        },
        {
          id: 5,
          title: "Beef Burger",
          description: "Juicy grilled beef burger with cheddar cheese.",
          image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
          rating: 4.4,
          reviews: 80,
          price: 11,
          restaurant: "Burger Hub"
        },
        {
          id: 6,
          title: "Pad Thai",
          description: "Thai stir-fried noodles with shrimp and peanuts.",
          image: "https://images.unsplash.com/photo-1559314809-0f31657def5e?w=500&q=80",
          rating: 4.5,
          reviews: 70,
          price: 12,
          restaurant: "Thai Corner"
        },
        {
          id: 7,
          title: "Chicken Biryani",
          description: "Fragrant basmati rice with spiced chicken.",
          image: "https://images.unsplash.com/photo-1600628422019-0b51d1c54d1c?w=500&q=80",
          rating: 4.7,
          reviews: 180,
          price: 15,
          restaurant: "Desi Grill"
        },
        {
          id: 8,
          title: "Falafel Wrap",
          description: "Crispy falafel with tahini in soft pita bread.",
          image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&q=80",
          rating: 4.3,
          reviews: 60,
          price: 9,
          restaurant: "Mediterranean Bites"
        }
      ];

      setDishes(localDishes);
    } catch (err) {
      console.error("Error loading featured dishes:", err);
      setDishesError("Failed to load featured dishes");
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
        <h2 className="explore-food-title">Featured Dishes</h2>

        {dishesLoading && (
          <div className="featured-dishes-loading">
            Loading featured dishes...
          </div>
        )}

        {dishesError && (
          <div className="featured-dishes-error">
            Error: {dishesError}
          </div>
        )}

        {!dishesLoading && !dishesError && dishes.length === 0 && (
          <div className="featured-dishes-empty">
            No featured dishes available
          </div>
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
                  <h3 className="explore-food-card-title">
                    {dish.title}
                  </h3>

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