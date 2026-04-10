import React, { useState } from 'react';
import './ContactSection.css';

const ContactSection = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitMessage('');

    try {
      // Simulate frontend-only submission
      await new Promise((resolve) => setTimeout(resolve, 800));

      const responseMessage = 'Message sent successfully!';

      setSubmitStatus('success');
      setSubmitMessage(responseMessage);

      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      console.error('Error submitting contact form:', err);
      setSubmitStatus('error');
      setSubmitMessage('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-section-container">
      <div className="contact-content-wrapper">
        {/* Left Column: Contact Form */}
        <div className="contact-form-column">
          <div className="form-card">
            <h2 className="form-title">Drop Us A Line</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input 
                type="text" 
                placeholder="Name" 
                className="form-input" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input 
                type="email" 
                placeholder="Email*" 
                className="form-input" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input 
                type="tel" 
                placeholder="Phone" 
                className="form-input" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <textarea 
                placeholder="Tell Us About Project *" 
                className="form-textarea" 
                rows="6" 
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>

              {submitStatus && (
                <div className={`contact-form-status ${submitStatus}`}>
                  {submitMessage}
                </div>
              )}

              <button 
                type="submit" 
                className="send-message-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                {!isSubmitting && (
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="send-icon">
                    <path d="M13.1797 0.273438C13.6445 0 14.2461 0.382812 14.1367 0.929688L12.168 12.7422C12.1133 13.1797 11.6484 13.4258 11.2656 13.2617L7.875 11.8125L6.125 13.9453C5.74219 14.4102 4.97656 14.1641 4.97656 13.5078V11.293L11.5391 3.28125C11.6758 3.11719 11.457 2.92578 11.3203 3.0625L3.47266 9.98047L0.546875 8.75C0.0546875 8.55859 0 7.84766 0.492188 7.57422L13.1797 0.273438Z" fill="white"/>
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Contact Information */}
        <div className="contact-info-column">
          <h2 className="info-title">CONTACT US</h2>
          <p className="info-description">
            We look forward to hearing from you. Our team is eager to assist you with any
            inquiries or feedback you have.
          </p>

          <div className="contact-details">
            <div className="contact-details-grid">

              <div className="detail-item">
                <span className="detail-icon">
                  <svg width="34" height="31" viewBox="0 0 34 31" fill="none">
                    <path d="M16.875 0C20.918 0 24.2578 3.33984 24.2578 7.38281C24.2578 10.7227 19.3945 16.6992 17.5781 18.9258C17.168 19.3359 16.5234 19.3359 16.1133 18.9258C14.2969 16.6992 9.49219 10.7227 9.49219 7.38281C9.49219 3.33984 12.7734 0 16.875 0Z" fill="#FF6F00"/>
                  </svg>
                </span>
                <div className="detail-text">
                  <p>22 KyaKhao St.,</p>
                  <p>Karachi, Pakistan,</p>
                  <p>12345</p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">
                  <svg width="31" height="31" viewBox="0 0 31 31" fill="none">
                    <path d="M29.0039 1.58203C29.6484 1.75781 30.1172 2.28516 30.1172 2.92969C30.1172 17.9883 17.9297 30.1172 2.92969 30.1172Z" fill="#FF6F00"/>
                  </svg>
                </span>
                <div className="detail-text">
                  <p>+92-21-1234-5678</p>
                  <p>+92-30-9876-5432</p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                    <path d="M14.5312 0C22.5586 0 29.0625 6.50391 29.0625 14.5312Z" fill="#FF6F00"/>
                  </svg>
                </span>
                <div className="detail-text">
                  <p>info@kyakhao.com</p>
                  <p>support@kyakhao.com</p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                    <path d="M28.9453 9.66797C29.5898 10.1953 30 10.957 30 11.8359Z" fill="#FF6F00"/>
                  </svg>
                </span>
                <div className="detail-text">
                  <p>info@kyakhao.com</p>
                  <p>support@kyakhao.com</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactSection;