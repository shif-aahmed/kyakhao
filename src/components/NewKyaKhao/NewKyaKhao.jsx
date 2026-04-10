import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NewKyaKhao.css';

const NewKyaKhao = () => {
  const navigate = useNavigate();
  const [newItems, setNewItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock new dishes data
  useEffect(() => {
    setLoading(true);
    setError(null);

    // Dummy data
    const mockDishes = [
      {
        id: 1,
        name: 'Spicy Paneer Tikka',
        description: 'Grilled paneer cubes with spicy marinade.',
        price: '₹250',
        image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 2,
        name: 'Chicken Biryani',
        description: 'Aromatic basmati rice with tender chicken pieces.',
        price: '₹350',
        image: 'https://images.unsplash.com/photo-1604908177520-3ed2f9efc19f?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 3,
        name: 'Veggie Pizza',
        description: 'Loaded with fresh vegetables and cheese.',
        price: '₹400',
        image: 'https://images.unsplash.com/photo-1601924582975-9c8a1df9181b?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 4,
        name: 'Chocolate Cake',
        description: 'Rich and moist chocolate delight.',
        price: '₹200',
        image: 'https://images.unsplash.com/photo-1600891964599-5a6f5f7e8a8f?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 5,
        name: 'Pasta Alfredo',
        description: 'Creamy alfredo sauce with penne pasta.',
        price: '₹300',
        image: 'https://images.unsplash.com/photo-1604908177520-8b3d2f9c3b5f?auto=format&fit=crop&w=1000&q=80'
      },
    ];

    // Simulate loading
    setTimeout(() => {
      setNewItems(mockDishes);
      setLoading(false);
    }, 500);
  }, []);

  const sliderRef = useRef(null);

  // Optional auto-scroll effect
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