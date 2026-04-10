import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import './FAQs.css';

const FAQs = () => {
  const [openFAQ, setOpenFAQ] = useState(0);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setLoading(true);
      setError(null);

      const localFaqs = [
        {
          id: 1,
          question: "How does KyaKhao work?",
          answer:
            "KyaKhao helps you discover restaurants and dishes based on your mood, cravings, and preferences. Simply explore dishes, filter cuisines, and find something delicious."
        },
        {
          id: 2,
          question: "Do I need an account to browse dishes?",
          answer:
            "No. You can freely browse dishes, cuisines, and recommendations without signing up."
        },
        {
          id: 3,
          question: "Can I filter dishes by cuisine or dietary preference?",
          answer:
            "Yes. You can filter dishes by cuisine, meal type, dietary options, price range, and spice level."
        },
        {
          id: 4,
          question: "Does KyaKhao offer home delivery?",
          answer:
            "KyaKhao focuses on helping you discover dishes and restaurants. Delivery options depend on the restaurant you choose."
        },
        {
          id: 5,
          question: "How are featured dishes selected?",
          answer:
            "Featured dishes are selected based on popularity, ratings, and curated recommendations."
        },
        {
          id: 6,
          question: "Can I suggest a restaurant or dish?",
          answer:
            "Yes. You can contact us through the quote form and suggest your favorite restaurants or dishes."
        }
      ];

      setFaqs(localFaqs);
    } catch (err) {
      console.error("Error loading FAQs:", err);
      setError("Failed to load FAQs");
      setFaqs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    console.log('Quote form submitted');
  };

  return (
    <div className="faqs-page">
      
      <div className="faqs-hero-banner">
        <div className="faqs-hero-background">
          <img
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=2000&q=80"
            alt="Food background"
          />
          <div className="faqs-hero-overlay"></div>
        </div>

        <div className="faqs-hero-content">
          <div className="faqs-hero-text">
            <h1 className="faqs-hero-heading">FAQs</h1>

            <p className="faqs-hero-subtitle">
              Find answers to common questions. If you need more help, we're just a message away!
            </p>
          </div>
        </div>
      </div>

      <div className="faqs-main-content">
        <div className="faqs-container">

          <div className="faqs-section">

            {loading && (
              <div className="faqs-loading">Loading FAQs...</div>
            )}

            {error && (
              <div className="faqs-error">Error: {error}</div>
            )}

            {!loading && !error && faqs.length === 0 && (
              <div className="faqs-empty">
                No FAQs available at the moment.
              </div>
            )}

            {!loading && !error && faqs.length > 0 && (
              <div className="faqs-list">

                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className={`faq-item ${openFAQ === index ? 'active' : ''}`}
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="faq-question">
                      <span className="question-text">
                        {faq.question}
                      </span>

                      <FontAwesomeIcon
                        icon={openFAQ === index ? faChevronUp : faChevronDown}
                        className="chevron-icon"
                      />
                    </div>

                    {openFAQ === index && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}

              </div>
            )}

          </div>

          <div className="quote-section">
            <div className="quote-form-container">

              <h3 className="quote-title">Get Free Quote</h3>

              <form className="quote-form" onSubmit={handleQuoteSubmit}>

                <div className="form-group">
                  <input
                    type="text"
                    placeholder="your name"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    placeholder="Business email"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <textarea
                    placeholder="Message"
                    className="form-textarea"
                    rows="4"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="quote-btn">
                  GET A QUOTE
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default FAQs;
