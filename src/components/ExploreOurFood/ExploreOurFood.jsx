import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { listCuisines } from "../../api";
import "./ExploreOurFood.css";

const ExploreOurFood = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch cuisines from API
  useEffect(() => {
    const fetchCuisines = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await listCuisines(20, 0);
        
        // Handle different response formats
        let cuisinesData = [];
        
        if (typeof data === 'string') {
          try {
            cuisinesData = JSON.parse(data);
          } catch (e) {
            cuisinesData = [];
          }
        } else if (Array.isArray(data)) {
          cuisinesData = data;
        } else if (data && Array.isArray(data.items)) {
          cuisinesData = data.items;
        } else if (data && Array.isArray(data.cuisines)) {
          cuisinesData = data.cuisines;
        } else if (data && data.data && Array.isArray(data.data)) {
          cuisinesData = data.data;
        } else {
          cuisinesData = [];
        }
        
        // Map API response to component format
        const mappedCuisines = cuisinesData.map((cuisine) => ({
          id: cuisine.id || cuisine.cuisine_id,
          title: cuisine.name || cuisine.title || cuisine.cuisine_name || 'Unknown Cuisine',
          description: cuisine.description || 'Explore rich tastes',
          image: cuisine.image || cuisine.image_url || cuisine.photo || 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop'
        }));
        
        setCategories(mappedCuisines);
      } catch (err) {
        console.error('Error fetching cuisines:', err);
        setError(err.message || 'Failed to load cuisines');
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCuisines();
  }, []);

  const sliderRef = useRef(null);

  // optional: autoplay scroll
  React.useEffect(() => {
    const interval = setInterval(() => {
      if (sliderRef.current) {
        sliderRef.current.scrollBy({ left: 320, behavior: "smooth" });
        // if reached end, scroll back to start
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
                onClick={() => navigate('/explore', { state: { cuisineId: category.id, cuisineName: category.title } })}
                style={{ cursor: 'pointer' }}
              >
                <div className="explore-food-image-container">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="explore-food-image"
                  />
                </div>
                <div className="explore-food-content">
                  <h3 className="explore-food-card-title">{category.title}</h3>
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
