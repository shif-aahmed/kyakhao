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
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AddToCartModal;
