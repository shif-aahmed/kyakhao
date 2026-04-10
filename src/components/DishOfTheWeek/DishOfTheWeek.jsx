import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DishOfTheWeek.css';

const DishOfTheWeek = () => {
  const navigate = useNavigate();

  const [dishes, setDishes] = useState([
    {
      id: 1,
      title: "Margherita Pizza",
      description: "Classic Italian pizza with fresh tomatoes, mozzarella and basil.",
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500&q=80",
      rating: 4.7,
      reviews: 120,
      price: 12.99,
      restaurant: "Italian Kitchen",
      featured_week: new Date().toISOString()
    },
    {
      id: 2,
      title: "Chicken Biryani",
      description: "Aromatic basmati rice cooked with tender chicken and spices.",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80",
      rating: 4.8,
      reviews: 210,
      price: 9.99,
      restaurant: "Spice House",
      featured_week: new Date().toISOString()
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // No API calls required — data is already available for frontend use
    setLoading(false);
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