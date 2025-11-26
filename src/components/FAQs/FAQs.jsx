import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { getFAQs, getFAQ } from '../../api';
import './FAQs.css';

const FAQs = () => {
  const [openFAQ, setOpenFAQ] = useState(0);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to fetch a single FAQ by ID
  const fetchFAQById = async (faqId) => {
    try {
      const data = await getFAQ(faqId);
      return data;
    } catch (err) {
      console.error('Error fetching FAQ by ID:', err);
      throw err;
    }
  };

  // Fetch FAQs from API
  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await getFAQs(0, 100);
        
        // Handle different response formats
        let faqsData = [];
        
        if (typeof data === 'string') {
          try {
            faqsData = JSON.parse(data);
          } catch (e) {
            faqsData = [];
          }
        } else if (Array.isArray(data)) {
          faqsData = data;
        } else if (data && Array.isArray(data.items)) {
          faqsData = data.items;
        } else if (data && Array.isArray(data.faqs)) {
          faqsData = data.faqs;
        } else if (data && data.data && Array.isArray(data.data)) {
          faqsData = data.data;
        } else {
          faqsData = [];
        }
        
        // Map API response to component format
        const mappedFaqs = faqsData.map((faq) => ({
          id: faq.id || faq.faq_id || faq._id || null,
          question: faq.question || faq.title || faq.faq_question || '',
          answer: faq.answer || faq.content || faq.faq_answer || faq.description || ''
        }));
        
        setFaqs(mappedFaqs);
      } catch (err) {
        console.error('Error fetching FAQs:', err);
        setError(err.message || 'Failed to load FAQs');
        setFaqs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  const toggleFAQ = async (index) => {
    const newOpenIndex = openFAQ === index ? -1 : index;
    setOpenFAQ(newOpenIndex);
    
    // If opening a FAQ and it has an ID, fetch full details
    if (newOpenIndex !== -1 && faqs[newOpenIndex] && faqs[newOpenIndex].id) {
      try {
        const fullFAQ = await fetchFAQById(faqs[newOpenIndex].id);
        
        // Update the FAQ with full details if available
        if (fullFAQ) {
          const updatedFaqs = [...faqs];
          updatedFaqs[newOpenIndex] = {
            ...updatedFaqs[newOpenIndex],
            question: fullFAQ.question || fullFAQ.title || fullFAQ.faq_question || updatedFaqs[newOpenIndex].question,
            answer: fullFAQ.answer || fullFAQ.content || fullFAQ.faq_answer || fullFAQ.description || updatedFaqs[newOpenIndex].answer
          };
          setFaqs(updatedFaqs);
        }
      } catch (err) {
        // Silently fail - use existing data if fetch fails
        console.error('Failed to fetch FAQ details:', err);
      }
    }
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Quote form submitted');
  };

  return (
    <div className="faqs-page">
      {/* Hero Section */}
      <div className="faqs-hero-banner">
        {/* Background Image */}
        <div className="faqs-hero-background">
          <img 
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80" 
            alt="Food background"
          />
          {/* Light overlay */}
          <div className="faqs-hero-overlay"></div>
        </div>

        {/* Content */}
        <div className="faqs-hero-content">
          <div className="faqs-hero-text">
            {/* Main Heading */}
            <h1 className="faqs-hero-heading">
              FAQs
            </h1>
            
            {/* Subtitle */}
            <p className="faqs-hero-subtitle">
              Find answers to common questions. If you need more help, we're just a message away!
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="faqs-main-content">
        <div className="faqs-container">
          {/* Left Column - FAQs */}
          <div className="faqs-section">
            {loading && (
              <div className="faqs-loading">Loading FAQs...</div>
            )}
            {error && (
              <div className="faqs-error">Error: {error}</div>
            )}
            {!loading && !error && faqs.length === 0 && (
              <div className="faqs-empty">No FAQs available at the moment.</div>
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
                      <span className="question-text">{faq.question}</span>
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

          {/* Right Column - Quote Form */}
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
