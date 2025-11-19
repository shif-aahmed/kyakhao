import React, { useState } from 'react';
import './AboutReservation.css';
import formBg from '../../assets/form-bg.jpg';
import aboutTable from '../../assets/about-table.png';
import donutLogo from '../../assets/donut.png';

const AboutReservation = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    time: '',
    tableSize: '',
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Reservation submitted:', formData);
    // Handle form submission here
  };

  return (
    <section className="about-reservation-section">
      <div className="about-reservation-background">
        <img src={formBg} alt="Background" className="about-reservation-bg-image" />
      </div>
      
      <div className="about-reservation-header">
        <img src={donutLogo} alt="Logo" className="about-reservation-logo" />
        <p className="about-reservation-subtitle">Book a Online Table</p>
        <h2 className="about-reservation-title">Reservation Choose Your Table</h2>
      </div>

      <div className="about-reservation-form-container">
        <div className="about-reservation-form-content">
          {/* Left Side - Illustration */}
          <div className="about-reservation-illustration">
            <img src={aboutTable} alt="Cafe illustration" className="about-reservation-illustration-img" />
          </div>

          {/* Right Side - Form */}
          <div className="about-reservation-form-wrapper">
            <form className="about-reservation-form" onSubmit={handleSubmit}>
              <div className="about-reservation-form-row">
                <div className="about-reservation-form-field">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name*"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="about-reservation-input"
                    required
                  />
                </div>
                <div className="about-reservation-form-field">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Eamil*"
                    value={formData.email}
                    onChange={handleChange}
                    className="about-reservation-input"
                    required
                  />
                </div>
              </div>

              <div className="about-reservation-form-row">
                <div className="about-reservation-form-field">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="about-reservation-input"
                  />
                </div>
                <div className="about-reservation-form-field">
                  <input
                    type="time"
                    name="time"
                    placeholder="Enter Time"
                    value={formData.time}
                    onChange={handleChange}
                    className="about-reservation-input"
                  />
                </div>
              </div>

              <div className="about-reservation-form-row">
                <div className="about-reservation-form-field">
                  <input
                    type="text"
                    name="tableSize"
                    placeholder="Table Size"
                    value={formData.tableSize}
                    onChange={handleChange}
                    className="about-reservation-input"
                  />
                </div>
                <div className="about-reservation-form-field about-reservation-date-field">
                  <input
                    type="date"
                    name="date"
                    placeholder="mm/dd/yyyy"
                    value={formData.date}
                    onChange={handleChange}
                    className="about-reservation-input"
                  />
                  <span className="about-reservation-calendar-icon">
                    <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.5469 1.17188H9.96094V0H8.78906V1.17188H2.92969V0H1.75781V1.17188H1.17188C0.527344 1.17188 0 1.69922 0 2.34375V11.7188C0 12.3633 0.527344 12.8906 1.17188 12.8906H10.5469C11.1914 12.8906 11.7188 12.3633 11.7188 11.7188V2.34375C11.7188 1.69922 11.1914 1.17188 10.5469 1.17188ZM10.5469 11.7188H1.17188V4.10156H10.5469V11.7188Z" fill="black"/>
                    </svg>
                  </span>
                </div>
              </div>

              <div className="about-reservation-form-row">
                <div className="about-reservation-form-field about-reservation-message-field">
                  <textarea
                    name="message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleChange}
                    className="about-reservation-textarea"
                    rows="4"
                  />
                </div>
              </div>

              <button type="submit" className="about-reservation-submit-btn">
                BOOK A TABLE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutReservation;

