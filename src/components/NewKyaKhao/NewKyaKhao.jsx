import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listDishes } from '../../api';
import './NewKyaKhao.css';

const NewKyaKhao = () => {
  const navigate = useNavigate();
  const [newItems, setNewItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch new dishes from API (sorted by newest first)
  useEffect(() => {
    const fetchNewDishes = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch dishes sorted by creation date (newest first)
        const data = await listDishes({
          limit: 10,
          offset: 0,
          sort: '-created_at' // Sort by newest first (descending order)
        });
        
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
        const mappedDishes = dishesData.map((dish) => {
          const priceValue = dish.price || dish.unit_price || 0;
          const priceLabel = typeof priceValue === 'number' 
            ? `₹${priceValue.toFixed(0)}` 
            : priceValue || '₹0';
          
          return {
            id: dish.id || dish.dish_id,
            name: dish.name || dish.title || dish.dish_name || 'Unknown Dish',
            description: dish.description || dish.details || 'Delicious dish',
            price: priceLabel,
            image: dish.image || dish.image_url || dish.photo || 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80'
          };
        });
        
        setNewItems(mappedDishes);
      } catch (err) {
        console.error('Error fetching new dishes:', err);
        setError(err.message || 'Failed to load new dishes');
        setNewItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNewDishes();
  }, []);

  const sliderRef = useRef(null);

  // optional auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (sliderRef.current) {
        sliderRef.current.scrollBy({ left: 320, behavior: 'smooth' });
        if (
          sliderRef.current.scrollLeft + sliderRef.current.offsetWidth >=
          sliderRef.current.scrollWidth
        ) {
          sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="new-kyakhao">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">New on KyaKhao</h2>
          <a href="/explore" className="view-all-link">View All New Items</a>
        </div>

        {loading && (
          <div className="new-items-loading">Loading new items...</div>
        )}
        {error && (
          <div className="new-items-error">Error: {error}</div>
        )}
        {!loading && !error && newItems.length === 0 && (
          <div className="new-items-empty">No new items available</div>
        )}
        {!loading && !error && newItems.length > 0 && (
          <div className="items-slider" ref={sliderRef}>
            {newItems.map((item) => (
              <div 
                key={item.id} 
                className="item-card"
                onClick={() => navigate(`/dish/${item.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-info">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  <div className="item-price">{item.price}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default NewKyaKhao;
