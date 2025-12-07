import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFeaturedDishOfTheWeek } from '../../api';
import './DishOfTheWeek.css';

const DishOfTheWeek = () => {
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedDishOfTheWeek = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await getFeaturedDishOfTheWeek(null, 10);
        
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
          restaurant: dish.restaurant?.name || dish.restaurant_name || null,
          featured_week: dish.featured_week || null
        }));
        
        setDishes(mappedDishes);
      } catch (err) {
        console.error('Error fetching featured dish of the week:', err);
        setError(err.message || 'Failed to load featured dish of the week');
        setDishes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedDishOfTheWeek();
  }, []);

  if (loading) {
    return (
      <section className="dish-of-week">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>Loading featured dish of the week...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="dish-of-week">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '2rem', color: '#dc2626' }}>
            <p>Error: {error}</p>
          </div>
        </div>
      </section>
    );
  }

  if (dishes.length === 0) {
    return null;
  }

  return (
    <section className="dish-of-week">
      <div className="container">
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem', textAlign: 'center' }}>
            Featured Dish of the Week
          </h2>
          {dishes[0]?.featured_week && (
            <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.95rem' }}>
              Week of {new Date(dishes[0].featured_week).toLocaleDateString()}
            </p>
          )}
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {dishes.map((dish) => (
            <div 
              key={dish.id} 
              style={{
                background: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
              onClick={() => navigate(`/dish/${dish.id}`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              {dish.image && (
                <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
                  <img 
                    src={dish.image} 
                    alt={dish.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              )}
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1f2937', marginBottom: '0.5rem' }}>
                  {dish.title}
                </h3>
                {dish.description && (
                  <p style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '0.75rem', lineHeight: '1.5' }}>
                    {dish.description}
                  </p>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                  {dish.rating > 0 && (
                    <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>
                      ⭐ {dish.rating} {dish.reviews > 0 && `(${dish.reviews})`}
                    </span>
                  )}
                  {dish.price > 0 && (
                    <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#dc2626' }}>
                      ${typeof dish.price === 'number' ? dish.price.toFixed(2) : dish.price}
                    </span>
                  )}
                </div>
                {dish.restaurant && (
                  <p style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.5rem' }}>
                    {dish.restaurant}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DishOfTheWeek;
