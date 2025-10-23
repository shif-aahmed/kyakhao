<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faShoppingCart, faCheck, faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import './AddToCartModal.css';

const AddToCartModal = ({ isOpen, onClose, item }) => {
  const [quantity, setQuantity] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!isOpen || !item || !mounted) return null;

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleConfirmAddToCart = () => {
    alert(`Added ${quantity} x ${item.name || item.title} to cart!`);
    onClose();
    setQuantity(1);
  };

  const handleClose = () => {
    onClose();
    setQuantity(1);
  };

  const calculateTotal = () => {
    const priceStr = item.price ? item.price.toString() : '0';
    const price = parseFloat(priceStr.replace('$', ''));
    return (price * quantity).toFixed(2);
  };

  const modalContent = (
    <div className="cart-modal-overlay" onClick={handleClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">
            <FontAwesomeIcon icon={faShoppingCart} className="cart-icon" />
            Add to Cart
          </h3>
          <button className="close-btn" onClick={handleClose}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>
        
        <div className="modal-content">
          <div className="dish-details">
            <div className="dish-image-large">
              <img src={item.image} alt={item.name || item.title} />
            </div>
            
            <div className="dish-info-large">
              <h4 className="dish-name-large">{item.name || item.title}</h4>
              <p className="dish-restaurant-large">{item.restaurant}</p>
              <div className="dish-price-large">{item.price}</div>
            </div>
          </div>
          
          <div className="quantity-section">
            <label className="quantity-label">Quantity:</label>
            <div className="quantity-controls">
              <button 
                className="quantity-btn"
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
              >
                <FontAwesomeIcon icon={faMinus} />
              </button>
              <span className="quantity-value">{quantity}</span>
              <button 
                className="quantity-btn"
                onClick={() => handleQuantityChange(quantity + 1)}
              >
                <FontAwesomeIcon icon={faPlus} />
              </button>
            </div>
          </div>
          
          <div className="total-section">
            <div className="total-label">Total:</div>
            <div className="total-price">
              ${calculateTotal()}
            </div>
          </div>
          
          <div className="modal-actions">
            <button className="cancel-btn" onClick={handleClose}>
              Cancel
            </button>
            <button className="confirm-add-btn" onClick={handleConfirmAddToCart}>
              <FontAwesomeIcon icon={faCheck} className="check-icon" />
              Add to Cart
            </button>
          </div>
=======
import React, { useState } from 'react';
import './AddToCartModal.css';

const AddToCartModal = ({ isOpen, onClose, dish }) => {
  const [selectedSize, setSelectedSize] = useState('S');
  const [quantity, setQuantity] = useState(1);

  const relatedItems = [
    { name: "Grilled Platter", price: "$19.00" },
    { name: "Eggstasy Omelet", price: "$14.00" },
    { name: "Scramble Shine", price: "$36.00" }
  ];

  const totalPrice = (parseFloat(dish?.price || '0') * quantity).toFixed(0);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="modal-body">
          {/* Left Section - Image */}
          <div className="modal-image-section">
            <img 
              src={dish?.image || "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop"} 
              alt={dish?.title || dish?.name || "Dish"}
              className="modal-dish-image"
            />
          </div>

          {/* Right Section - Content */}
          <div className="modal-content-section">
            {/* Dish Title */}
            <h2 className="modal-dish-title">{dish?.title || dish?.name || "Chess Mashala"}</h2>
            
            {/* Description */}
            <p className="modal-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
            </p>

            {/* Size Selection */}
            <div className="size-section">
              <label className="size-label">Size</label>
              <div className="size-buttons">
                {['S', 'M', 'L'].map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Related Items */}
            <div className="related-items">
              <div className="related-cards">
                {relatedItems.map((item, index) => (
                  <div key={index} className="related-card">
                    <div className="related-card-image">
                      {/* Image placeholder - can be replaced with actual images */}
                    </div>
                    <div className="related-card-content">
                      <div className="related-item-name">{item.name}</div>
                      <div className="related-item-price">{item.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity and Purchase */}
            <div className="purchase-section">
              <div className="quantity-selector">
                <button 
                  className="quantity-btn" 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <span className="quantity-display">{quantity}</span>
                <button 
                  className="quantity-btn" 
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
              
              <div className="purchase-actions">
                <button className="buy-now-btn">Buy Now</button>
                <div className="total-price">${totalPrice}</div>
              </div>
            </div>
          </div>
>>>>>>> temp-backup
        </div>
      </div>
    </div>
  );
<<<<<<< HEAD

  return createPortal(modalContent, document.body);
=======
>>>>>>> temp-backup
};

export default AddToCartModal;
