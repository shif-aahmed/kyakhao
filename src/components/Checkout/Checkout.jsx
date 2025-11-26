import React, { useState, useEffect } from 'react';
import { getCart, updateCartItem, removeCartItem, clearCart, applyPromoCode, createOrderFromCart } from '../../api';
import logoImage from '../../assets/logo.png';
import './Checkout.css';

const Checkout = () => {
  // State for cart items
  const [cartItems, setCartItems] = useState([]);
  const [cartLoading, setCartLoading] = useState(true);
  const [cartError, setCartError] = useState(null);
  const [promoCode, setPromoCode] = useState('');
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const [promoMessage, setPromoMessage] = useState({ message: '', type: '' });
  const [orderForm, setOrderForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    delivery_address: '',
    delivery_city: '',
    delivery_notes: ''
  });
  const [orderStatus, setOrderStatus] = useState({ loading: false, message: '', type: '' });

  // Fetch cart items from API
  useEffect(() => {
    const fetchCart = async () => {
      try {
        setCartLoading(true);
        setCartError(null);
        
        const data = await getCart();
        
        // Handle different response formats
        let cartData = null;
        
        if (typeof data === 'string') {
          try {
            cartData = JSON.parse(data);
          } catch (e) {
            cartData = null;
          }
        } else if (data && data.data) {
          cartData = data.data;
        } else if (data && data.cart) {
          cartData = data.cart;
        } else {
          cartData = data;
        }
        
        // Extract items from cart data
        let items = [];
        
        if (cartData && Array.isArray(cartData.items)) {
          items = cartData.items;
        } else if (cartData && Array.isArray(cartData)) {
          items = cartData;
        } else if (cartData && cartData.cart_items && Array.isArray(cartData.cart_items)) {
          items = cartData.cart_items;
        } else {
          items = [];
        }
        
        // Map API response to component format
        const mappedItems = items.map((item) => ({
          id: item.id || item.item_id || item.cart_item_id,
          name: item.dish?.name || item.name || item.dish_name || 'Unknown Dish',
          price: item.price || item.dish?.price || item.unit_price || 0,
          quantity: item.quantity || 1,
          image: item.dish?.image || item.image || item.dish_image || null,
          special_instructions: item.special_instructions || item.specialInstructions || null
        }));
        
        setCartItems(mappedItems);
      } catch (err) {
        console.error('Error fetching cart:', err);
        setCartError(err.message || 'Failed to load cart');
        setCartItems([]);
      } finally {
        setCartLoading(false);
      }
    };

    fetchCart();
  }, []);

  // Function to update quantity
  const updateQuantity = async (id, change) => {
    const item = cartItems.find(item => item.id === id);
    if (!item) return;

    const newQuantity = Math.max(1, item.quantity + change);
    
    // Optimistically update UI
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === id 
          ? { ...item, quantity: newQuantity }
          : item
      )
    );

    try {
      const data = await updateCartItem(id, {
        quantity: newQuantity,
        special_instructions: item.special_instructions || undefined
      });
      
      // Handle different response formats and update item if needed
      let updatedItem = null;
      
      if (typeof data === 'string') {
        try {
          updatedItem = JSON.parse(data);
        } catch (e) {
          updatedItem = null;
        }
      } else if (data && data.data) {
        updatedItem = data.data;
      } else if (data && data.item) {
        updatedItem = data.item;
      } else {
        updatedItem = data;
      }

      // Update item with API response if available
      if (updatedItem) {
        setCartItems(prevItems => 
          prevItems.map(item => 
            item.id === id 
              ? { 
                  ...item, 
                  quantity: updatedItem.quantity || newQuantity,
                  special_instructions: updatedItem.special_instructions || item.special_instructions
                }
              : item
          )
        );
      }
    } catch (err) {
      console.error('Error updating cart item:', err);
      // Revert on error
      setCartItems(prevItems => 
        prevItems.map(item => 
          item.id === id 
            ? { ...item, quantity: item.quantity }
            : item
        )
      );
    }
  };

  // Function to remove item
  const removeItem = async (id) => {
    // Optimistically remove from UI
    const itemToRemove = cartItems.find(item => item.id === id);
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));

    try {
      await removeCartItem(id);
    } catch (err) {
      console.error('Error removing cart item:', err);
      // Revert on error - add item back
      if (itemToRemove) {
        setCartItems(prevItems => [...prevItems, itemToRemove]);
      }
      alert(`Failed to remove item: ${err.message}`);
    }
  };

  // Function to clear cart
  const handleClearCart = async () => {
    const confirmed = confirm('Are you sure you want to clear all items from your cart?');
    if (!confirmed) {
      return;
    }

    try {
      await clearCart();
      // Clear cart items from state
      setCartItems([]);
      alert('Cart cleared successfully!');
    } catch (err) {
      console.error('Error clearing cart:', err);
      alert(`Failed to clear cart: ${err.message}`);
    }
  };

  // Handle promo code application
  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      setPromoMessage({ message: 'Please enter a promo code', type: 'error' });
      setTimeout(() => setPromoMessage({ message: '', type: '' }), 3000);
      return;
    }

    try {
      setIsApplyingPromo(true);
      setPromoMessage({ message: '', type: '' });

      const orderAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
      const dishIds = cartItems
        .map(item => item.id)
        .filter(id => id);

      const data = await applyPromoCode({
        promo_code: promoCode.trim(),
        order_amount: orderAmount,
        dish_ids: dishIds
      });
      setPromoMessage({ message: 'Promo code applied successfully!', type: 'success' });
      setTimeout(() => setPromoMessage({ message: '', type: '' }), 3000);
    } catch (err) {
      console.error('Error applying promo code:', err);
      setPromoMessage({ message: err.message || 'Failed to apply promo code', type: 'error' });
      setTimeout(() => setPromoMessage({ message: '', type: '' }), 3000);
    } finally {
      setIsApplyingPromo(false);
    }
  };

  const handleOrderInputChange = (e) => {
    const { name, value } = e.target;
    setOrderForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      setOrderStatus({ loading: false, type: 'error', message: 'Add items to your cart before placing an order.' });
      return;
    }

    if (!orderForm.customer_name.trim() || !orderForm.customer_email.trim()) {
      setOrderStatus({ loading: false, type: 'error', message: 'Please provide at least your name and email.' });
      return;
    }

    setOrderStatus({ loading: true, type: '', message: '' });

    const cartItemIds = cartItems.map(item => item.id).filter(Boolean);
    const payload = {
      ...orderForm,
      delivery_fee: deliveryFee,
      tax_amount: parseFloat(taxAmount.toFixed(2)),
      discount_amount: 0,
      cart_item_ids: cartItemIds.length ? cartItemIds : null
    };

    try {
      const result = await createOrderFromCart(payload);
      setOrderStatus({
        loading: false,
        type: 'success',
        message: `Order ${result.order_number || result.id} created successfully!`
      });
    } catch (err) {
      console.error('Error creating order:', err);
      setOrderStatus({
        loading: false,
        type: 'error',
        message: err.message || 'Failed to place order.'
      });
    }
  };

  // Calculate totals
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const taxAmount = subtotal * 0.1; // 10% tax
  const deliveryFee = 2.0;
  const total = subtotal + taxAmount + deliveryFee;
  return (
    <div className="checkout-page">
      {/* Header */}
      <header className="checkout-header">
        <div className="header-content">
          <div className="logo">
            <img src={logoImage} alt="KyaKhao" className="logo-image" />
          </div>
          
          <nav className="header-nav">
            <a href="#" className="nav-link">Home</a>
            <a href="#" className="nav-link">Explore</a>
            <a href="#" className="nav-link">AI Pick</a>
            <a href="#" className="nav-link">Kitchen</a>
            <a href="#" className="nav-link">Reservation</a>
            <a href="#" className="nav-link">Contact</a>
          </nav>
          
          <div className="header-actions">
            <button className="search-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="signin-btn">Sign In</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="checkout-hero-section">
        <div className="hero-background">
          <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop" alt="Kitchen background" />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">Cart Page</h1>
          <p className="hero-subtitle">Review your order before checkout. If you have any <br />questions, we’re here to assist you!</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="checkout-main-content">
        <div className="checkout-container">
          <div className="checkout-grid">
            {/* Left Column - Cart Items */}
            <div className="cart-items-section">
              <div className="cart-table">
                {/* Loading State */}
                {cartLoading && (
                  <div className="cart-loading">Loading cart...</div>
                )}
                
                {/* Error State */}
                {cartError && (
                  <div className="cart-error">Error: {cartError}</div>
                )}
                
                {/* Empty State */}
                {!cartLoading && !cartError && cartItems.length === 0 && (
                  <div className="cart-empty">Your cart is empty.</div>
                )}
                
                {/* Cart Items */}
                {!cartLoading && !cartError && cartItems.length > 0 && (
                  <>
                    <div className="table-header">
                      <div className="header-item">Item</div>
                      <div className="header-item">Price</div>
                      <div className="header-item">Quantity</div>
                      <div className="header-item">Subtotal</div>
                      <div className="header-item">Remove</div>
                    </div>
                    
                    {cartItems.map((item) => (
                  <div key={item.id} className="cart-item-row">
                    <div className="item-details">
                      <div className="item-image-placeholder">
                        {item.image ? (
                          <img src={item.image} alt={item.name} />
                        ) : (
                          <div className="placeholder-icon">🍝</div>
                        )}
                      </div>
                      <span className="item-name">{item.name}</span>
                    </div>
                    <div className="item-price">${item.price.toFixed(2)}</div>
                    <div className="quantity-selector">
                      <button 
                        className="quantity-btn" 
                        onClick={() => updateQuantity(item.id, -1)}
                      >-</button>
                      <span className="quantity-display">{item.quantity}</span>
                      <button 
                        className="quantity-btn" 
                        onClick={() => updateQuantity(item.id, 1)}
                      >+</button>
                    </div>
                    <div className="item-subtotal">${(item.price * item.quantity).toFixed(2)}</div>
                    <button 
                      className="remove-item-btn"
                      onClick={() => removeItem(item.id)}
                    >×</button>
                  </div>
                    ))}
                  </>
                )}
              </div>
              
              {/* Cart Actions */}
              {!cartLoading && !cartError && cartItems.length > 0 && (
                <div className="cart-actions">
                  <a href="#" className="back-link">Back</a>
                  <button className="cancel-order-btn" onClick={handleClearCart}>Cancel Order</button>
                </div>
              )}
            </div>
            
            {/* Right Column - Order Summary */}
            <div className="order-summary-section">
              {/* Coupon Section */}
              <div className="coupon-section">
                <h3 className="coupon-title">Coupon Code</h3>
                <input 
                  type="text" 
                  placeholder="Enter your Coupon Code" 
                  className="coupon-input"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button 
                  className="apply-coupon-btn"
                  onClick={handleApplyPromo}
                  disabled={isApplyingPromo}
                >
                  {isApplyingPromo ? 'Applying...' : 'Apply Your Coupon'}
                </button>
                {promoMessage.message && (
                  <div className={`promo-message ${promoMessage.type}`}>
                    {promoMessage.message}
                  </div>
                )}
              </div>
              
              {/* Order Summary */}
              <div className="order-summary">
                <h3 className="summary-title">Order Summary</h3>
                <div className="summary-item">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-item">
                  <span>Delivery</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="summary-item">
                  <span>Tax</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>
                <div className="summary-item total-row">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="order-form-section">
                <h3 className="order-form-title">Delivery & Contact</h3>
                <div className="form-grid">
                  <label className="form-field">
                    <span className="form-label">Full Name*</span>
                    <input
                      type="text"
                      name="customer_name"
                      className="form-input"
                      value={orderForm.customer_name}
                      onChange={handleOrderInputChange}
                      placeholder="Jane Doe"
                    />
                  </label>
                  <label className="form-field">
                    <span className="form-label">Email*</span>
                    <input
                      type="email"
                      name="customer_email"
                      className="form-input"
                      value={orderForm.customer_email}
                      onChange={handleOrderInputChange}
                      placeholder="you@example.com"
                    />
                  </label>
                  <label className="form-field">
                    <span className="form-label">Phone</span>
                    <input
                      type="tel"
                      name="customer_phone"
                      className="form-input"
                      value={orderForm.customer_phone}
                      onChange={handleOrderInputChange}
                      placeholder="+1 (555) 123-4567"
                    />
                  </label>
                  <label className="form-field">
                    <span className="form-label">City</span>
                    <input
                      type="text"
                      name="delivery_city"
                      className="form-input"
                      value={orderForm.delivery_city}
                      onChange={handleOrderInputChange}
                      placeholder="New York"
                    />
                  </label>
                  <label className="form-field full-width-field">
                    <span className="form-label">Address</span>
                    <input
                      type="text"
                      name="delivery_address"
                      className="form-input"
                      value={orderForm.delivery_address}
                      onChange={handleOrderInputChange}
                      placeholder="123 Main Street, Apt 4B"
                    />
                  </label>
                  <label className="form-field full-width-field">
                    <span className="form-label">Delivery Notes</span>
                    <textarea
                      name="delivery_notes"
                      className="form-input form-textarea"
                      rows="2"
                      value={orderForm.delivery_notes}
                      onChange={handleOrderInputChange}
                      placeholder="Leave it at the door if nobody answers"
                    />
                  </label>
                </div>
                <button
                  className="place-order-btn"
                  onClick={handlePlaceOrder}
                  disabled={orderStatus.loading}
                >
                  {orderStatus.loading ? 'Placing Order…' : 'Place Order from Cart'}
                </button>
                {orderStatus.message && (
                  <p className={`order-status ${orderStatus.type}`}>
                    {orderStatus.message}
                  </p>
                )}
              </div>
              
              {/* Payment Method */}
              <div className="payment-section">
                <h3 className="payment-title">Payment Method</h3>
                <div className="payment-inputs">
                  <div className="payment-input-placeholder"></div>
                  <div className="payment-input-placeholder"></div>
                  <div className="payment-input-placeholder"></div>
                  <div className="payment-input-placeholder"></div>
                  <div className="payment-input-placeholder"></div>
                </div>
                <button className="proceed-btn">Apply Your Coupon</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
