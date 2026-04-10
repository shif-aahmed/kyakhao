import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./ExploreOurFood.css";

const ExploreOurFood = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([
    {
      id: 1,
      title: "Italian",
      description: "Explore rich tastes",
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Chinese",
      description: "Explore rich tastes",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Mexican",
      description: "Explore rich tastes",
      image: "https://images.unsplash.com/photo-1600891963935-c4c79b1e1f7a?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      title: "Japanese",
      description: "Explore rich tastes",
      image: "https://images.unsplash.com/photo-1562158070-622a9b3d2a0f?w=300&h=200&fit=crop"
    },
    {
      id: 5,
      title: "Indian",
      description: "Explore rich tastes",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop"
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sliderRef = useRef(null);

  // optional: autoplay scroll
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
        <h2 className="explore-food-title">Taste by Cuisine</h2>

        {loading && (
          <div className="explore-food-loading">Loading cuisines...</div>
        )}

        {error && (
          <div className="explore-food-error">Error: {error}</div>
        )}

        {!loading && !error && categories.length === 0 && (
          <div className="explore-food-empty">No cuisines available</div>
        )}

        {!loading && !error && categories.length > 0 && (
          <div className="explore-food-slider" ref={sliderRef}>
            {categories.map((category) => (
              <div
                key={category.id}
                className="explore-food-card"
                onClick={() =>
                  navigate("/explore", {
                    state: {
                      cuisineId: category.id,
                      cuisineName: category.title
                    }
                  })
                }
                style={{ cursor: "pointer" }}
              >
                <div className="explore-food-image-container">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="explore-food-image"
                  />
                </div>

                <div className="explore-food-content">
                  <h3 className="explore-food-card-title">
                    {category.title}
                  </h3>

                  <p className="explore-food-description">
                    {category.description}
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

export default ExploreOurFood;