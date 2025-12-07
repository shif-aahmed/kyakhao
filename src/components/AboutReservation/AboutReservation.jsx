import React, { useState } from 'react';
import './AboutReservation.css';
import formBg from '../../assets/form-bg.jpg';
import aboutTable from '../../assets/about-table.png';
import donutLogo from '../../assets/donut.png';

const AboutReservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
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
                    name="name"
                    placeholder="Name*"
                    value={formData.name}
                    onChange={handleChange}
                    className="about-reservation-input"
                    required
                  />
                </div>
              </div>

              <div className="about-reservation-form-row">
                <div className="about-reservation-form-field">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email*"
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
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="about-reservation-input"
                  />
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
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutReservation;

