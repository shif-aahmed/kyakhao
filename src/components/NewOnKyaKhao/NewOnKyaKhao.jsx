import React from 'react';
import './NewOnKyaKhao.css';

const NewOnKyaKhao = () => {
  const newItems = [
    {
      id: 1,
      name: "Butter Chicken",
      description: "Creamy tomato-based curry with tender chicken pieces, a North Indian classic",
      price: "₹380",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 2,
      name: "Margherita Pizza",
      description: "Classic Italian pizza with fresh mozzarella, tomato sauce, and basil",
      price: "₹450",
      image: "https://images.unsplash.com/photo-1650947809364-a4e4f88d2e56?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=663"
    },
    {
      id: 3,
      name: "Tacos Al Pastor",
      description: "Authentic Mexican tacos with marinated pork and fresh toppings",
      price: "₹290",
      image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1194"
    },
    {
      id: 4,
      name: "Sushi Platter",
      description: "Fresh assortment of nigiri and maki rolls with premium fish",
      price: "₹200",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
  ];

  return (
    <section className="new-on-kyakhao">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">New on KyaKhao</h2>
          <a href="/explore" className="view-all-link">View All New Items</a>
        </div>
        
        <div className="items-grid">
          {newItems.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-image">
                <img 
                  src={item.image} 
                  alt={item.name}
                />
              </div>
              <div className="item-info">
                <h3 className="item-name">{item.name}</h3>
                <p className="item-description">{item.description}</p>
                <div className="item-price">{item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewOnKyaKhao;
