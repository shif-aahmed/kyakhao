import React, { useState } from 'react'
import './ReservationSidebar.css'
import ReservationConfirmation from '../ReservationConfirmation/ReservationConfirmation'

const ReservationSidebar = ({ isOpen, onClose, restaurant }) => {
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [guests, setGuests] = useState(2)
  const [specialRequests, setSpecialRequests] = useState('')
  const [showConfirmation, setShowConfirmation] = useState(false)

  const timeSlots = [
    '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', 
    '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
  ]

  const handleReserve = () => {
    // Handle reservation logic here
    console.log('Reservation details:', {
      restaurant: restaurant?.name,
      date: selectedDate,
      time: selectedTime,
      guests,
      specialRequests
    })
    setShowConfirmation(true)
  }

  const handleCloseConfirmation = () => {
    setShowConfirmation(false)
    onClose()
  }

  if (!isOpen) return null

  return (
<<<<<<< HEAD
    <div className="reservation-sidebar-overlay" onClick={onClose}>
      <div className="reservation-sidebar-container" onClick={(e) => e.stopPropagation()}>
        <div className="reservation-sidebar-header">
          <h2>Reserve a Table</h2>
          <button className="reservation-sidebar-close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="reservation-sidebar-content">
          {restaurant && (
            <div className="reservation-sidebar-restaurant-info">
              <h3>{restaurant.name}</h3>
              <p>{restaurant.cuisine} • {restaurant.location}</p>
              <div className="reservation-sidebar-rating">
                <span className="reservation-sidebar-star">⭐</span>
=======
    <div className="sidebar-overlay" onClick={onClose}>
      <div className="reservation-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="sidebar-header">
          <h2>Reserve a Table</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="sidebar-content">
          {restaurant && (
            <div className="restaurant-info">
              <h3>{restaurant.name}</h3>
              <p>{restaurant.cuisine} • {restaurant.location}</p>
              <div className="rating">
                <span className="star">⭐</span>
>>>>>>> temp-backup
                <span>{restaurant.rating}</span>
                <span>({restaurant.reviews} reviews)</span>
              </div>
            </div>
          )}

<<<<<<< HEAD
          <div className="reservation-sidebar-form-section">
=======
          <div className="form-section">
>>>>>>> temp-backup
            <label>Select Date</label>
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
<<<<<<< HEAD
              className="reservation-sidebar-form-input"
            />
          </div>

          <div className="reservation-sidebar-form-section">
            <label>Select Time</label>
            <div className="reservation-sidebar-time-slots">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  className={`reservation-sidebar-time-btn ${selectedTime === time ? 'selected' : ''}`}
=======
              className="form-input"
            />
          </div>

          <div className="form-section">
            <label>Select Time</label>
            <div className="time-slots">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  className={`time-btn ${selectedTime === time ? 'selected' : ''}`}
>>>>>>> temp-backup
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

<<<<<<< HEAD
          <div className="reservation-sidebar-form-section">
            <label>Number of Guests</label>
            <div className="reservation-sidebar-guests-selector">
              <button 
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="reservation-sidebar-guest-btn"
              >
                -
              </button>
              <span className="reservation-sidebar-guest-count">{guests}</span>
              <button 
                onClick={() => setGuests(guests + 1)}
                className="reservation-sidebar-guest-btn"
=======
          <div className="form-section">
            <label>Number of Guests</label>
            <div className="guests-selector">
              <button 
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="guest-btn"
              >
                -
              </button>
              <span className="guest-count">{guests}</span>
              <button 
                onClick={() => setGuests(guests + 1)}
                className="guest-btn"
>>>>>>> temp-backup
              >
                +
              </button>
            </div>
          </div>

<<<<<<< HEAD
          <div className="reservation-sidebar-form-section">
=======
          <div className="form-section">
>>>>>>> temp-backup
            <label>Special Requests (Optional)</label>
            <textarea
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="Any special dietary requirements or requests..."
<<<<<<< HEAD
              className="reservation-sidebar-form-textarea"
=======
              className="form-textarea"
>>>>>>> temp-backup
              rows="3"
            />
          </div>

<<<<<<< HEAD
          <div className="reservation-sidebar-footer">
            <button className="reservation-sidebar-reserve-btn" onClick={handleReserve}>
              Confirm Reservation
            </button>
            <button className="reservation-sidebar-cancel-btn" onClick={onClose}>
=======
          <div className="sidebar-footer">
            <button className="reserve-btn" onClick={handleReserve}>
              Confirm Reservation
            </button>
            <button className="cancel-btn" onClick={onClose}>
>>>>>>> temp-backup
              Cancel
            </button>
          </div>
        </div>
      </div>
      
      <ReservationConfirmation 
        isOpen={showConfirmation}
        onClose={handleCloseConfirmation}
        reservationData={{
          restaurant: restaurant?.name,
          date: selectedDate || 'Friday, July 26, 2024',
          time: selectedTime || '8:00 PM',
          guests: guests.toString(),
          confirmationId: 'KYK-001234567'
        }}
      />
    </div>
  )
}

export default ReservationSidebar
