import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddToCartModal.css';

// Determine API base URL
const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_BASE_URL) ||
  (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.API_BASE_URL) ||
  'http://localhost:5000';

const AddToCartModal = ({ isOpen, onClose, dish }) => {
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('S');
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [addToCartError, setAddToCartError] = useState('');

  const relatedItems = [
    { name: "Grilled Platter", price: "$19.00" },
    { name: "Eggstasy Omelet", price: "$14.00" },
    { name: "Scramble Shine", price: "$36.00" }
  ];

  const totalPrice = (parseFloat(dish?.price || '0') * quantity).toFixed(0);

  const handleAddToCart = async () => {
    if (!dish || !dish.id) {
      setAddToCartError('Dish information is missing');
      return;
    }

    try {
      setIsAddingToCart(true);
      setAddToCartError('');
      
      const response = await fetch(`${API_BASE_URL}/api/v1/cart/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dish_id: dish.id,
          quantity: quantity,
          special_instructions: specialInstructions.trim() || undefined
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || errorData.message || `Failed to add item to cart: ${response.statusText}`);
      }

      const data = await response.json();
      
      // Handle different response formats
      let cartItem = null;
      
      if (typeof data === 'string') {
        try {
          cartItem = JSON.parse(data);
        } catch (e) {
          cartItem = null;
        }
      } else if (data && data.data) {
        cartItem = data.data;
      } else if (data && data.item) {
        cartItem = data.item;
      } else {
        cartItem = data;
      }

      // Close modal and show success
      onClose();
      alert('Item added to cart successfully!');
    } catch (err) {
      console.error('Error adding item to cart:', err);
      setAddToCartError(err.message || 'Failed to add item to cart. Please try again.');
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!dish || !dish.id) {
      setAddToCartError('Dish information is missing');
      return;
    }

    try {
      setIsAddingToCart(true);
      setAddToCartError('');
      
      const response = await fetch(`${API_BASE_URL}/api/v1/cart/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dish_id: dish.id,
          quantity: quantity,
          special_instructions: specialInstructions.trim() || undefined
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || errorData.message || `Failed to add item to cart: ${response.statusText}`);
      }

      const data = await response.json();
      
      // Close modal and navigate to checkout
      onClose();
      navigate('/checkout');
    } catch (err) {
      console.error('Error adding item to cart:', err);
      setAddToCartError(err.message || 'Failed to add item to cart. Please try again.');
    } finally {
      setIsAddingToCart(false);
    }
  };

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

            {/* Special Instructions */}
            <div className="special-instructions-section">
              <label className="special-instructions-label">Special Instructions (Optional)</label>
              <textarea
                className="special-instructions-input"
                placeholder="Any special requests or instructions..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                rows={3}
              />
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
              
              {addToCartError && (
                <div className="add-to-cart-error">{addToCartError}</div>
              )}
              
              <div className="purchase-actions">
                <button 
                  className="add-to-cart-btn" 
                  onClick={handleAddToCart}
                  disabled={isAddingToCart}
                >
                  {isAddingToCart ? 'Adding...' : 'Add to Cart'}
                </button>
                <button 
                  className="buy-now-btn" 
                  onClick={handleBuyNow}
                  disabled={isAddingToCart}
                >
                  Buy Now
                </button>
                <div className="total-price">${totalPrice}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddToCartModal;
