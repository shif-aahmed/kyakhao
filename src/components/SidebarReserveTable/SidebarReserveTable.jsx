import React, { useState } from 'react';
import { createReservation, getCart, applyPromoCode } from '../../api';
import './SidebarReserveTable.css';

const SidebarReserveTable = ({ isOpen, onClose, restaurant }) => {
  // Initialize with today's date in YYYY-MM-DD format for date input
  const today = new Date();
  const todayFormatted = today.toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayFormatted);
  const [selectedTime, setSelectedTime] = useState('7:00 PM');
  const [guestCount, setGuestCount] = useState(2);
  const [seatingPreference, setSeatingPreference] = useState('Indoor');
  const [selectedOccasion, setSelectedOccasion] = useState('');
  const [tableDecor, setTableDecor] = useState(false);
  const [selectedDecor, setSelectedDecor] = useState('Starter');
  const [couponCode, setCouponCode] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showWaitingModal, setShowWaitingModal] = useState(false);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const [promoMessage, setPromoMessage] = useState({ message: '', type: '' });
  const [isCreatingReservation, setIsCreatingReservation] = useState(false);
  const [reservationError, setReservationError] = useState('');

  const timeSlots = [
    '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ];

  const occasions = [
    'Birthday', 'Anniversary', 'Business Meeting', 'Date Night',
    'Family Dinner', 'Celebration', 'Other'
  ];

  const formatDate = (dateString) => {
    if (!dateString) return 'October 26, 2024';
    const date = new Date(dateString);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const buildReservationTimeIso = () => {
    // Use selectedDate if it's a valid date string (YYYY-MM-DD), otherwise use today
    const todayIso = new Date().toISOString().split('T')[0];
    const baseDate = selectedDate || todayIso;
    
    // Ensure the date is in YYYY-MM-DD format
    let dateToUse = baseDate;
    if (baseDate && !baseDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
      // If not in YYYY-MM-DD format, try to parse it
      const parsed = new Date(baseDate);
      if (!isNaN(parsed.getTime())) {
        dateToUse = parsed.toISOString().split('T')[0];
      } else {
        dateToUse = todayIso;
      }
    }
    
    const parsedDate = new Date(dateToUse + 'T00:00:00');
    const [timePart, meridiem] = (selectedTime || '7:00 PM').split(' ');
    const [hourPart, minutePart] = (timePart || '7:00').split(':');
    let hour = parseInt(hourPart, 10);
    const minute = parseInt(minutePart, 10) || 0;

    if (meridiem === 'PM' && hour < 12) {
      hour += 12;
    }
    if (meridiem === 'AM' && hour === 12) {
      hour = 0;
    }

    const normalizedDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
    normalizedDate.setHours(hour, minute, 0, 0);
    return normalizedDate.toISOString();
  };

  const getCustomerInfo = () => {
    const defaultName = 'Guest';
    const defaultEmail = 'guest@example.com';
    const stored = sessionStorage.getItem('userData');

    if (!stored) {
      return { name: defaultName, email: defaultEmail };
    }

    try {
      const parsed = JSON.parse(stored);
      const name =
        parsed.fullName ||
        parsed.name ||
        parsed.customer_name ||
        parsed.customerName ||
        defaultName;
      const email = parsed.email || parsed.customer_email || parsed.user_email || defaultEmail;
      return { name, email };
    } catch (err) {
      console.warn('Unable to parse userData for reservation', err);
      return { name: defaultName, email: defaultEmail };
    }
  };

  const buildSpecialRequests = () => {
    const requests = [];
    if (selectedOccasion) {
      requests.push(`Occasion: ${selectedOccasion}`);
    }
    if (tableDecor) {
      requests.push(`Decor plan: ${selectedDecor}`);
    }
    if (couponCode) {
      requests.push(`Coupon: ${couponCode}`);
    }
    return requests.join(' | ');
  };

  const handleReserve = async () => {
    if (isCreatingReservation) {
      return;
    }

    const restaurantId = restaurant?.id || restaurant?.restaurant_id || restaurant?.restaurantId;

    if (!restaurantId) {
      setReservationError('Restaurant information is required to create a reservation.');
      return;
    }

    const { name, email } = getCustomerInfo();
    const reservationTime = buildReservationTimeIso();
    const specialRequests = buildSpecialRequests();

    const reservationPayload = {
      restaurant_id: restaurantId,
      customer_name: name,
      customer_email: email,
      reservation_time: reservationTime,
      party_size: guestCount
    };

    if (specialRequests) {
      reservationPayload.special_requests = specialRequests;
    }

    console.log('Reservation payload:', reservationPayload);

    try {
      setIsCreatingReservation(true);
      setReservationError('');
      setShowWaitingModal(true);
      await createReservation(reservationPayload);
      setShowWaitingModal(false);
      onClose(); // close sidebar
      setTimeout(() => setShowConfirmation(true), 300); // show confirmation popup
    } catch (err) {
      console.error('Error creating reservation:', err);
      setShowWaitingModal(false);
      setReservationError(err.message || 'Failed to create reservation. Please try again.');
    } finally {
      setIsCreatingReservation(false);
    }
  };

  const closeConfirmation = () => setShowConfirmation(false);
  const closeWaitingModal = () => {
    setShowWaitingModal(false);
    // Close all modals and return to page
  };

  const handleApplyPromo = async () => {
    if (!couponCode.trim()) {
      setPromoMessage({ message: 'Please enter a promo code', type: 'error' });
      setTimeout(() => setPromoMessage({ message: '', type: '' }), 3000);
      return;
    }

    try {
      setIsApplyingPromo(true);
      setPromoMessage({ message: '', type: '' });

      // Fetch cart to get order amount and dish IDs
      let orderAmount = 0;
      let dishIds = [];

      try {
        const cartData = await getCart();
        if (cartData) {
          let cartItems = [];
          
          if (typeof cartData === 'string') {
            try {
              const parsed = JSON.parse(cartData);
              cartItems = parsed.items || parsed.cart_items || [];
            } catch (e) {
              cartItems = [];
            }
          } else if (cartData && Array.isArray(cartData.items)) {
            cartItems = cartData.items;
          } else if (cartData && Array.isArray(cartData)) {
            cartItems = cartData;
          } else if (cartData && cartData.data && Array.isArray(cartData.data.items)) {
            cartItems = cartData.data.items;
          } else if (cartData && cartData.cart && Array.isArray(cartData.cart.items)) {
            cartItems = cartData.cart.items;
          }

          if (cartItems.length > 0) {
            orderAmount = cartItems.reduce((sum, item) => {
              const price = item.price || item.dish?.price || item.unit_price || 0;
              const quantity = item.quantity || 1;
              return sum + (price * quantity);
            }, 0);
            
            dishIds = cartItems
              .map(item => item.dish_id || item.dish?.id || item.id)
              .filter(id => id);
          }
        }
      } catch (cartErr) {
        // If cart fetch fails, continue with default values
        console.log('Could not fetch cart, using default values');
      }

      const data = await applyPromoCode({
        promo_code: couponCode.trim(),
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

  if (!isOpen && !showConfirmation && !showWaitingModal) return null;

  return (
    <>
      {isOpen && (
        <div className="sidebar-reserve-table-overlay" onClick={onClose}>
          <div
            className="sidebar-reserve-table-container"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sidebar-reserve-table-header">
              <div className="sidebar-reserve-table-title-section">
                <h2 className="sidebar-reserve-table-title">Reserve Your Table</h2>
                <p className="sidebar-reserve-table-subtitle">
                  Book a premium dining experience with ease.
                </p>
              </div>
              <button className="sidebar-reserve-table-close-btn" onClick={onClose}>
                ×
              </button>
            </div>

            {/* Content */}
            <div className="sidebar-reserve-table-content">
              {/* Restaurant */}
              <div className="sidebar-reserve-table-field">
                <label className="sidebar-reserve-table-label">Restaurant</label>
                <div className="sidebar-reserve-table-dropdown">
                  <input
                    type="text"
                    value={restaurant?.name || 'Premium Eats Downtown'}
                    readOnly
                    className="sidebar-reserve-table-input"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="sidebar-reserve-table-field">
                <label className="sidebar-reserve-table-label">Date</label>
                <div className="sidebar-reserve-table-date-input">
                  <span className="sidebar-reserve-table-calendar-icon">🗓️</span>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="sidebar-reserve-table-input"
                  />
                </div>
              </div>

              {/* Time Slot */}
              <div className="sidebar-reserve-table-field">
                <label className="sidebar-reserve-table-label">Time Slot</label>
                <div className="sidebar-reserve-table-time-slots">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      className={`sidebar-reserve-table-time-btn ${
                        selectedTime === time ? 'selected' : ''
                      }`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                <div className="sidebar-reserve-table-divider"></div>
              </div>

              {/* Guests */}
              <div className="sidebar-reserve-table-field">
                <label className="sidebar-reserve-table-label">Guests</label>
                <div className="sidebar-reserve-table-guests-selector">
                  <button
                    className="sidebar-reserve-table-guest-btn"
                    onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                  >
                    −
                  </button>
                  <span className="sidebar-reserve-table-guest-count">{guestCount}</span>
                  <button
                    className="sidebar-reserve-table-guest-btn"
                    onClick={() => setGuestCount(guestCount + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Seating Preference */}
              <div className="sidebar-reserve-table-field">
                <label className="sidebar-reserve-table-label">Seating Preference</label>
                <div className="sidebar-reserve-table-seating-options">
                  <label className="sidebar-reserve-table-seating-option">
                    <input
                      type="radio"
                      name="seating"
                      value="Indoor"
                      checked={seatingPreference === 'Indoor'}
                      onChange={(e) => setSeatingPreference(e.target.value)}
                      className="sidebar-reserve-table-radio"
                    />
                    <span className="sidebar-reserve-table-radio-label">Indoor</span>
                  </label>
                  <label className="sidebar-reserve-table-seating-option">
                    <input
                      type="radio"
                      name="seating"
                      value="Outdoor"
                      checked={seatingPreference === 'Outdoor'}
                      onChange={(e) => setSeatingPreference(e.target.value)}
                      className="sidebar-reserve-table-radio"
                    />
                    <span className="sidebar-reserve-table-radio-label">Outdoor</span>
                  </label>
                </div>
              </div>

              {/* Occasion */}
              <div className="sidebar-reserve-table-field">
                <label className="sidebar-reserve-table-label">Occasion (Optional)</label>
                <div className="sidebar-reserve-table-dropdown">
                  <input
                    type="text"
                    value={selectedOccasion}
                    placeholder="Select occasion"
                    onChange={(e) => setSelectedOccasion(e.target.value)}
                    className="sidebar-reserve-table-input"
                  />
                </div>
              </div>

              {/* Table Decor Toggle */}
              <div className="sidebar-reserve-table-field">
                <div className="sidebar-reserve-table-toggle-section">
                  <label className="sidebar-reserve-table-label">Add table décor</label>
                  <div
                    className={`sidebar-reserve-table-toggle ${tableDecor ? 'active' : ''}`}
                    onClick={() => setTableDecor(!tableDecor)}
                  >
                    <div className="sidebar-reserve-table-toggle-slider"></div>
                  </div>
                </div>
              </div>

              {/* Table Decor Selection */}
              {tableDecor && (
                <div className="sidebar-reserve-table-decor-section">
                  <p className="sidebar-reserve-table-decor-title">
                    Choose a décor level to match your table style.
                  </p>

                  <div className="sidebar-reserve-table-decor-options">
                    {['Starter', 'Plus', 'Premium'].map((level) => (
                      <button
                        key={level}
                        className={`sidebar-reserve-table-decor-btn ${
                          selectedDecor === level ? 'selected' : ''
                        }`}
                        onClick={() => setSelectedDecor(level)}
                      >
                        {level}
                      </button>
                    ))}
                  </div>

                  {/* Dynamic Plan Details */}
                  <div className="sidebar-reserve-table-decor-box">
                    <h4 className="sidebar-reserve-table-decor-plan">
                      {selectedDecor} Plan Inclusions
                    </h4>
                    <ul className="sidebar-reserve-table-decor-list">
                      {selectedDecor === 'Starter' && (
                        <>
                          <li>25+ fresh flowers</li>
                          <li>LED candle set</li>
                          <li>3-color theme arrangement</li>
                          <li>Rose-petal centerpiece</li>
                          <li>Custom name banner/message</li>
                        </>
                      )}

                      {selectedDecor === 'Plus' && (
                        <>
                          <li>40+ premium flowers</li>
                          <li>LED & real candle mix</li>
                          <li>Custom floral arch or heart stand</li>
                          <li>Luxury table runner & accessories</li>
                          <li>Handwritten card & small cake</li>
                        </>
                      )}

                      {selectedDecor === 'Premium' && (
                        <>
                          <li>80+ exotic flowers (roses, orchids, lilies)</li>
                          <li>Grand floral arch & light setup</li>
                          <li>Custom signage or neon name board</li>
                          <li>5-color theme with luxury fabrics</li>
                          <li>Personalized gifts & champagne setup</li>
                        </>
                      )}
                    </ul>
                    <p className="sidebar-reserve-table-decor-note">
                      Décor is arranged by the restaurant based on availability.
                    </p>
                  </div>
                </div>
              )}

              {/* Coupon */}
              <div className="sidebar-reserve-table-field">
                <label className="sidebar-reserve-table-label">Coupon Code or Loyalty ID</label>
                <div className="sidebar-reserve-table-coupon-section">
                  <input
                    type="text"
                    value={couponCode}
                    placeholder="Enter code"
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="sidebar-reserve-table-input"
                  />
                  <button 
                    className="sidebar-reserve-table-apply-btn"
                    onClick={handleApplyPromo}
                    disabled={isApplyingPromo}
                  >
                    {isApplyingPromo ? 'Applying...' : 'Apply'}
                  </button>
                </div>
                {promoMessage.message && (
                  <div className={`sidebar-reserve-table-promo-message ${promoMessage.type}`}>
                    {promoMessage.message}
                  </div>
                )}
                <p className="sidebar-reserve-table-loyalty-text">
                  You have 1200 loyalty points.
                </p>
              </div>
            </div>

            {/* Footer */}
            {reservationError && (
              <div className="reservation-error-message">{reservationError}</div>
            )}
            <div className="sidebar-reserve-table-footer">
              <button
                className="sidebar-reserve-table-reserve-btn"
                onClick={handleReserve}
                disabled={isCreatingReservation}
              >
                {isCreatingReservation ? 'Booking…' : 'Reserve Table'}
              </button>
              <button className="sidebar-reserve-table-cancel-btn" onClick={onClose}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Popup */}
      {showConfirmation && (
        <div className="reservation-confirmation-overlay" onClick={closeConfirmation}>
          <div
            className="reservation-confirmation-container"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="reservation-confirmation-header">
              <button className="reservation-confirmation-back-btn" onClick={closeConfirmation}>
                ←
              </button>
              <div className="reservation-confirmation-header-content">
                <h2 className="reservation-confirmation-title">Reservation Confirmed!</h2>
                <p className="reservation-confirmation-subtitle">
                  Your dining experience at {restaurant?.name || 'The Gourmet Haven'} is all set.
                </p>
              </div>
            </div>

            {/* Reservation Details Card */}
            <div className="reservation-confirmation-details-card">
              <h3 className="reservation-confirmation-restaurant-name">
                {restaurant?.name || 'The Gourmet Haven'}
              </h3>
              <p className="reservation-confirmation-address">
                {restaurant?.address || '123 Culinary Lane, Foodville, CA 90210'}
              </p>
              
              <div className="reservation-confirmation-details-list">
                <div className="reservation-confirmation-detail-item">
                  <span className="reservation-confirmation-detail-label">
                    <span className="reservation-confirmation-icon">
                      <svg width="17" height="19" viewBox="0 0 17 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.14062 4.15L4.14062 0.83C4.14062 0.371608 4.51223 0 4.97062 0C5.42902 0 5.80062 0.371608 5.80062 0.83L5.80062 4.15C5.80062 4.60839 5.42902 4.98 4.97062 4.98C4.51223 4.98 4.14062 4.60839 4.14062 4.15Z" fill="#565D6D"/>
                        <path d="M10.8008 4.15L10.8008 0.83C10.8008 0.371608 11.1724 0 11.6308 0C12.0892 0 12.4608 0.371608 12.4608 0.83L12.4608 4.15C12.4608 4.60839 12.0892 4.98 11.6308 4.98C11.1724 4.98 10.8008 4.60839 10.8008 4.15Z" fill="#565D6D"/>
                        <path d="M14.94 4.17994C14.94 3.72155 14.5684 3.34994 14.11 3.34994L2.49 3.34994C2.03161 3.34994 1.66 3.72155 1.66 4.17994L1.66 15.7999C1.66 16.2584 2.03161 16.6299 2.49 16.6299L14.11 16.6299C14.5684 16.6299 14.94 16.2584 14.94 15.7999L14.94 4.17994ZM16.6 15.7999C16.6 17.1752 15.4852 18.2899 14.11 18.2899L2.49 18.2899C1.11481 18.2899 0 17.1752 0 15.7999L0 4.17994C0 2.80476 1.11481 1.68994 2.49 1.68994L14.11 1.68994C15.4852 1.68994 16.6 2.80476 16.6 4.17994L16.6 15.7999Z" fill="#565D6D"/>
                        <path d="M15.77 6.66003C16.2284 6.66003 16.6 7.03164 16.6 7.49003C16.6 7.94844 16.2284 8.32003 15.77 8.32003L0.83 8.32003C0.371608 8.32003 0 7.94844 0 7.49003C0 7.03164 0.371608 6.66003 0.83 6.66003L15.77 6.66003Z" fill="#565D6D"/>
                      </svg>
                    </span> Date
                  </span>
                  <span className="reservation-confirmation-detail-value">{formatDate(selectedDate)}</span>
                </div>
                <div className="reservation-confirmation-detail-item">
                  <span className="reservation-confirmation-detail-label">
                    <span className="reservation-confirmation-icon">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.4691 10C17.4691 5.87443 14.1247 2.53 9.99914 2.53C5.87358 2.53 2.52914 5.87443 2.52914 10C2.52914 14.1256 5.87358 17.47 9.99914 17.47C14.1247 17.47 17.4691 14.1256 17.4691 10ZM19.1291 10C19.1291 15.0423 15.0415 19.13 9.99914 19.13C4.95678 19.13 0.869141 15.0423 0.869141 10C0.869141 4.95764 4.95678 0.869995 9.99914 0.869995C15.0415 0.869995 19.1291 4.95764 19.1291 10Z" fill="#565D6D"/>
                        <path d="M9.17969 5.01005C9.17969 4.55166 9.55128 4.18005 10.0097 4.18005C10.4681 4.18005 10.8397 4.55166 10.8397 5.01005L10.8397 9.47695L13.7009 10.9076L13.7747 10.9497C14.1301 11.175 14.2644 11.6369 14.0721 12.0213C13.88 12.4057 13.4296 12.5758 13.0363 12.4265L12.9584 12.3925L9.63843 10.7325C9.35731 10.5919 9.17969 10.3045 9.17969 9.99005L9.17969 5.01005Z" fill="#565D6D"/>
                      </svg>
                    </span> Time
                  </span>
                  <span className="reservation-confirmation-detail-value">{selectedTime}</span>
                </div>
                <div className="reservation-confirmation-detail-item">
                  <span className="reservation-confirmation-detail-label">
                    <span className="reservation-confirmation-icon">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.4794 17.4901V15.8301C12.4794 15.1697 12.2168 14.5365 11.7499 14.0695C11.3414 13.661 10.8057 13.4089 10.2358 13.3522L9.98938 13.3401H5.00938C4.34899 13.3401 3.71584 13.6026 3.24887 14.0695C2.7819 14.5365 2.51937 15.1697 2.51937 15.8301L2.51937 17.4901C2.51937 17.9485 2.14777 18.3201 1.68937 18.3201C1.23098 18.3201 0.859375 17.9485 0.859375 17.4901L0.859375 15.8301C0.859375 14.7294 1.29692 13.6741 2.07519 12.8958C2.85347 12.1176 3.90873 11.6801 5.00938 11.6801H9.98938L10.1952 11.685C11.2209 11.7358 12.1939 12.1663 12.9236 12.8958C13.7018 13.6741 14.1394 14.7294 14.1394 15.8301V17.4901C14.1394 17.9485 13.7678 18.3201 13.3094 18.3201C12.851 18.3201 12.4794 17.9485 12.4794 17.4901Z" fill="#565D6D"/>
                        <path d="M14.9907 5.83006C14.9907 5.27853 14.8078 4.74245 14.4703 4.30624C14.1749 3.92444 13.7756 3.63784 13.3226 3.47948L13.1256 3.4195L13.0446 3.39437C12.6501 3.2482 12.4229 2.82394 12.5307 2.40794C12.6386 1.99204 13.043 1.73219 13.4588 1.79597L13.5423 1.81299L13.7076 1.85919C14.5296 2.10901 15.2551 2.6089 15.7826 3.29062C16.3452 4.01768 16.6507 4.91075 16.6507 5.83006C16.6507 6.74938 16.3452 7.64244 15.7826 8.36954C15.22 9.09654 14.4322 9.61645 13.5423 9.84711C13.0986 9.96215 12.6458 9.6958 12.5307 9.25217C12.4156 8.80853 12.682 8.35568 13.1256 8.24063C13.6596 8.1022 14.1327 7.79014 14.4703 7.35389C14.8079 6.91768 14.9907 6.3816 14.9907 5.83006Z" fill="#565D6D"/>
                        <path d="M17.4938 17.4904V15.8312L17.4849 15.6254C17.4449 15.1471 17.2676 14.689 16.9718 14.3074C16.676 13.9258 16.2765 13.6394 15.8232 13.4815L15.6263 13.4215L15.5452 13.3963C15.1506 13.2506 14.9231 12.8268 15.0305 12.4107C15.138 11.9948 15.542 11.7338 15.9578 11.7972L16.0412 11.8149L16.2066 11.8612C17.029 12.1102 17.7559 12.6087 18.284 13.2902C18.8473 14.0168 19.153 14.9102 19.1537 15.8296V17.4904C19.1537 17.9488 18.7821 18.3204 18.3238 18.3204C17.8654 18.3204 17.4938 17.9488 17.4938 17.4904Z" fill="#565D6D"/>
                        <path d="M9.98961 5.83005C9.98961 4.45487 8.87484 3.34005 7.49961 3.34005C6.12442 3.34005 5.00961 4.45487 5.00961 5.83005C5.00961 7.20524 6.12442 8.32005 7.49961 8.32005C8.87484 8.32005 9.98961 7.20524 9.98961 5.83005ZM11.6496 5.83005C11.6496 8.12203 9.79157 9.98005 7.49961 9.98005C5.20763 9.98005 3.34961 8.12203 3.34961 5.83005C3.34961 3.53808 5.20763 1.68005 7.49961 1.68005C9.79157 1.68005 11.6496 3.53808 11.6496 5.83005Z" fill="#565D6D"/>
                      </svg>
                    </span> Guests
                  </span>
                  <span className="reservation-confirmation-detail-value">{guestCount} Adults</span>
                </div>
                <div className="reservation-confirmation-detail-item">
                  <span className="reservation-confirmation-detail-label">
                    <span className="reservation-confirmation-icon">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.6392 8.33995L8.33922 8.33995L8.33922 16.64L15.8092 16.64C16.0293 16.64 16.2404 16.5525 16.396 16.3968C16.5517 16.2411 16.6392 16.0301 16.6392 15.81L16.6392 8.33995ZM3.35922 15.81C3.35922 16.0301 3.44673 16.2411 3.60238 16.3968C3.75804 16.5525 3.96909 16.64 4.18922 16.64H6.67922L6.67922 8.33995H3.35922L3.35922 15.81ZM16.6392 4.18995C16.6392 3.96982 16.5517 3.75877 16.396 3.60312C16.2404 3.44746 16.0293 3.35995 15.8092 3.35995L8.33922 3.35995V6.67995L16.6392 6.67995V4.18995ZM3.35922 6.67995L6.67922 6.67995L6.67922 3.35995H4.18922C3.96909 3.35995 3.75804 3.44746 3.60238 3.60312C3.44673 3.75877 3.35922 3.96982 3.35922 4.18995V6.67995ZM18.2992 15.81C18.2992 16.4704 18.0367 17.1035 17.5697 17.5705C17.1028 18.0374 16.4697 18.3 15.8092 18.3L4.18922 18.3C3.52883 18.3 2.89568 18.0374 2.42871 17.5705C1.96175 17.1035 1.69922 16.4703 1.69922 15.81L1.69922 4.18995C1.69922 3.52956 1.96175 2.89641 2.42871 2.42945C2.89568 1.96248 3.52883 1.69995 4.18922 1.69995L15.8092 1.69995C16.4696 1.69995 17.1028 1.96248 17.5697 2.42945C18.0367 2.89641 18.2992 3.52956 18.2992 4.18995L18.2992 15.81Z" fill="#565D6D"/>
                      </svg>
                    </span> Table
                  </span>
                  <span className="reservation-confirmation-detail-value">Window View (Table 12)</span>
                </div>
                <div className="reservation-confirmation-detail-item">
                  <span className="reservation-confirmation-detail-label">
                    <span className="reservation-confirmation-icon">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.4691 5.84999C17.4691 5.62985 17.3817 5.41881 17.226 5.26315C17.0897 5.12691 16.911 5.04287 16.721 5.02404L16.6391 5.01999L3.35914 5.01999C3.13901 5.01999 2.92796 5.10749 2.77231 5.26315C2.61665 5.41881 2.52914 5.62985 2.52914 5.84999V6.78617C3.09847 6.93322 3.62361 7.22977 4.04648 7.65265C4.6691 8.27526 5.01914 9.11944 5.01914 9.99999C5.01914 10.8805 4.6691 11.7247 4.04648 12.3473C3.62366 12.7702 3.0984 13.0659 2.52914 13.213V14.15C2.52914 14.3701 2.61665 14.5812 2.77231 14.7368C2.92796 14.8925 3.13901 14.98 3.35914 14.98L16.6391 14.98C16.8593 14.98 17.0703 14.8925 17.226 14.7368C17.3817 14.5812 17.4691 14.3701 17.4691 14.15V13.213C16.8998 13.0659 16.3746 12.7702 15.9518 12.3473C15.3681 11.7636 15.0239 10.9851 14.9832 10.1645L14.9791 9.99999C14.9791 9.11944 15.3292 8.27526 15.9518 7.65265C16.3747 7.22977 16.8998 6.93322 17.4691 6.78617V5.84999ZM19.1291 7.50999C19.1291 7.96838 18.7575 8.33999 18.2991 8.33999C17.8589 8.33999 17.4368 8.51503 17.1254 8.82628C16.8142 9.13762 16.6391 9.55975 16.6391 9.99999L16.6473 10.1637C16.6849 10.5439 16.853 10.9012 17.1254 11.1737C17.4368 11.4849 17.8589 11.66 18.2991 11.66C18.7575 11.66 19.1291 12.0316 19.1291 12.49V14.15C19.1291 14.8104 18.8666 15.4435 18.3997 15.9105C17.9327 16.3775 17.2996 16.64 16.6391 16.64L3.35914 16.64C2.69875 16.64 2.0656 16.3775 1.59864 15.9105C1.13167 15.4435 0.869141 14.8103 0.869141 14.15L0.869141 12.49L0.873191 12.4049C0.915795 11.9864 1.26947 11.66 1.69914 11.66C2.1394 11.66 2.5615 11.4849 2.87281 11.1737C3.18413 10.8624 3.35914 10.4402 3.35914 9.99999C3.35914 9.55975 3.18413 9.13762 2.87281 8.82628C2.5615 8.51503 2.1394 8.33999 1.69914 8.33999C1.24075 8.33999 0.869141 7.96838 0.869141 7.50999L0.869141 5.84999C0.869141 5.1896 1.13167 4.55645 1.59864 4.08948C2.0656 3.62251 2.69875 3.35999 3.35914 3.35999L16.6391 3.35999L16.8856 3.37214C17.4554 3.4288 17.9911 3.68095 18.3997 4.08948C18.8666 4.55645 19.1291 5.1896 19.1291 5.84999V7.50999Z" fill="#565D6D"/>
                        <path d="M10 5.82997V4.16997C10 3.71157 10.3716 3.33997 10.83 3.33997C11.2884 3.33997 11.66 3.71157 11.66 4.16997V5.82997C11.66 6.28836 11.2884 6.65997 10.83 6.65997C10.3716 6.65997 10 6.28836 10 5.82997Z" fill="#565D6D"/>
                        <path d="M10 15.83V14.17C10 13.7116 10.3716 13.34 10.83 13.34C11.2884 13.34 11.66 13.7116 11.66 14.17V15.83C11.66 16.2884 11.2884 16.66 10.83 16.66C10.3716 16.66 10 16.2884 10 15.83Z" fill="#565D6D"/>
                        <path d="M10 10.83V9.16997C10 8.71156 10.3716 8.33997 10.83 8.33997C11.2884 8.33997 11.66 8.71156 11.66 9.16997V10.83C11.66 11.2884 11.2884 11.66 10.83 11.66C10.3716 11.66 10 11.2884 10 10.83Z" fill="#565D6D"/>
                      </svg>
                    </span> Reservation ID
                  </span>
                  <span className="reservation-confirmation-detail-value">GH-DRS-192837</span>
                </div>
              </div>
            </div>

            {/* Current Plan Card */}
            <div className="reservation-confirmation-plan-card">
              <h4 className="reservation-confirmation-plan-title">
                Your Current Plan: {tableDecor ? selectedDecor : 'Standard'} Dining
              </h4>
              <ul className="reservation-confirmation-plan-benefits">
                {tableDecor && selectedDecor === 'Starter' && (
                  <>
                    <li><span className="reservation-confirmation-checkmark">✓</span> 25+ fresh flowers</li>
                    <li><span className="reservation-confirmation-checkmark">✓</span> Rose-petal centerpiece</li>
                    <li><span className="reservation-confirmation-checkmark">✓</span> LED candle set</li>
                  </>
                )}
                {tableDecor && selectedDecor === 'Plus' && (
                  <>
                    <li><span className="reservation-confirmation-checkmark">✓</span> 40+ premium flowers</li>
                    <li><span className="reservation-confirmation-checkmark">✓</span> LED & real candle mix</li>
                    <li><span className="reservation-confirmation-checkmark">✓</span> Custom floral arch or heart stand</li>
                  </>
                )}
                {tableDecor && selectedDecor === 'Premium' && (
                  <>
                    <li><span className="reservation-confirmation-checkmark">✓</span> 80+ exotic flowers</li>
                    <li><span className="reservation-confirmation-checkmark">✓</span> Grand floral arch & light setup</li>
                    <li><span className="reservation-confirmation-checkmark">✓</span> Custom signage or neon name board</li>
                  </>
                )}
                {!tableDecor && (
                  <>
                    <li><span className="reservation-confirmation-checkmark">✓</span> 25+ fresh flowers</li>
                    <li><span className="reservation-confirmation-checkmark">✓</span> Rose-petal centerpiece</li>
                    <li><span className="reservation-confirmation-checkmark">✓</span> LED candle set</li>
                  </>
                )}
              </ul>
              <p className="reservation-confirmation-upgrade-prompt">
                Upgrade for exclusive benefits!
              </p>
            </div>

            {/* Upgrade Call-to-Action */}
            <p className="reservation-confirmation-upgrade-text">
              Want more? Upgrade to Premium and unlock premium décor styling, special treats, and VIP table perks.
            </p>

            {/* Action Buttons */}
            <div className="reservation-confirmation-actions">
              <button className="reservation-confirmation-confirm-btn" onClick={() => {
                setShowConfirmation(false);
                setTimeout(() => setShowWaitingModal(true), 300);
              }}>
                Confirm Reservation
              </button>
              <a href="#" className="reservation-confirmation-change-link" onClick={(e) => { e.preventDefault(); closeConfirmation(); }}>
                Change Your Plan
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Please Wait Modal */}
      {showWaitingModal && (
        <div className="reservation-waiting-overlay" onClick={closeWaitingModal}>
          <div
            className="reservation-waiting-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="reservation-waiting-close-btn" onClick={closeWaitingModal}>
              ×
            </button>
            <div className="reservation-waiting-icon">
              <svg width="94" height="94" viewBox="0 0 94 94" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g opacity="0.72">
                  <path d="M82.1609 47C82.1609 27.5807 66.4186 11.8382 46.9991 11.8382C27.5797 11.8382 11.8372 27.5807 11.8372 47C11.8372 66.4196 27.5797 82.1619 46.9991 82.1619C66.4186 82.1619 82.1609 66.4196 82.1609 47ZM89.9747 47C89.9747 70.7347 70.7337 89.9757 46.9991 89.9757C23.2643 89.9757 4.02344 70.7347 4.02344 47C4.02344 23.2653 23.2643 4.02441 46.9991 4.02441C70.7337 4.02441 89.9747 23.2653 89.9747 47Z" fill="#DE3B40"/>
                  <path d="M43.1211 23.5294C43.1211 21.3717 44.8702 19.6226 47.028 19.6226C49.1857 19.6226 50.9348 21.3717 50.9348 23.5294L50.9348 44.5555L64.403 51.2897L64.7499 51.4878C66.4229 52.5481 67.055 54.7227 66.1502 56.532C65.2457 58.3413 63.1259 59.1418 61.2744 58.4393L60.9079 58.2791L45.2804 50.4654C43.9572 49.8036 43.1211 48.4506 43.1211 46.9707L43.1211 23.5294Z" fill="#DE3B40"/>
                </g>
              </svg>
            </div>
            <h2 className="reservation-waiting-title">Please Wait a Moment</h2>
            <p className="reservation-waiting-message">
              We're checking restaurant availability. You'll receive a confirmation in about <span className="reservation-waiting-highlight">10 minutes</span>.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default SidebarReserveTable;
