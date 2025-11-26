import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getActivePlan, subscribeToMembership } from '../api';
import './PaymentSetup.css';

function PaymentSetup() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPlan = location.state?.plan || 'Premium';
  const [planPrice, setPlanPrice] = useState('PKR 1,100/month');
  const [planData, setPlanData] = useState(null);
  const [cardNumber, setCardNumber] = useState('');
  const [expDate, setExpDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Fetch active membership plan
  useEffect(() => {
    const fetchActivePlan = async () => {
      try {
        const data = await getActivePlan();
        
        // Handle different response formats
        let plan = null;
        
        if (typeof data === 'string') {
          try {
            plan = JSON.parse(data);
          } catch (e) {
            plan = null;
          }
        } else if (data && data.data) {
          plan = data.data;
        } else if (data && data.plan) {
          plan = data.plan;
        } else {
          plan = data;
        }
        
        if (plan) {
          setPlanData(plan);
          
          // Extract price from plan data
          // Try different possible field names for price
          const price = plan.price || plan.amount || plan.monthly_price || plan.cost || plan.fee;
          const currency = plan.currency || plan.currency_code || 'PKR';
          const period = plan.period || plan.billing_period || 'month';
          
          if (price) {
            // Format price based on currency and period
            const formattedPrice = `${currency} ${price.toLocaleString()}/${period}`;
            setPlanPrice(formattedPrice);
          }
        }
      } catch (err) {
        console.error('Error fetching active plan:', err);
        // Keep default price on error
      }
    };

    fetchActivePlan();
  }, []);

  const onBack = () => navigate(-1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    // Validate terms acceptance
    if (!termsAccepted) {
      setSubmitError('Please accept the terms and conditions to continue');
      return;
    }
    
    // Parse expiry date (format: MM/YY or MM/YYYY)
    const expParts = expDate.split('/');
    let expMonth = null;
    let expYear = null;
    
    if (expParts.length === 2) {
      expMonth = parseInt(expParts[0].trim());
      const yearPart = expParts[1].trim();
      // If year is 2 digits, assume 20XX
      if (yearPart.length === 2) {
        expYear = 2000 + parseInt(yearPart);
      } else {
        expYear = parseInt(yearPart);
      }
    }
    
    // Basic validation
    if (!cardNumber || !expDate || !cvv || !nameOnCard) {
      setSubmitError('Please fill in all card details');
      return;
    }
    
    if (!expMonth || !expYear || expMonth < 1 || expMonth > 12) {
      setSubmitError('Please enter a valid expiry date (MM/YY or MM/YYYY)');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const data = await subscribeToMembership({
        card_number: cardNumber.replace(/\s/g, ''), // Remove spaces
        exp_month: expMonth,
        exp_year: expYear,
        cvv: cvv,
        name_on_card: nameOnCard.trim(),
        terms_accepted: termsAccepted
      });
      
      // Handle different response formats
      let subscriptionData = null;
      
      if (typeof data === 'string') {
        try {
          subscriptionData = JSON.parse(data);
        } catch (e) {
          subscriptionData = null;
        }
      } else if (data && data.data) {
        subscriptionData = data.data;
      } else if (data && data.subscription) {
        subscriptionData = data.subscription;
      } else {
        subscriptionData = data;
      }
      
      // Subscription successful - set subscription flags and navigate
      try {
        sessionStorage.setItem('hasSubscription', '1');
        localStorage.setItem('hasSubscription', '1');
        const origin = sessionStorage.getItem('tasteOriginPath');
        if (origin) {
          const nonContentOrigins = ['/pricing', '/payment-setup', '/'];
          if (nonContentOrigins.includes(origin)) {
            navigate('/ai-picks', { state: { showTasteSurvey: true }, replace: true });
            return;
          }
          navigate(origin, { state: { showTasteSurvey: true }, replace: true });
          return;
        }
      } catch {
        // If no origin, go to home page
      }
      // Fallback to AI Picks with survey prompt
      navigate('/ai-picks', { state: { showTasteSurvey: true }, replace: true });
    } catch (err) {
      console.error('Error subscribing to membership:', err);
      setSubmitError(err.message || 'Failed to process subscription. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="payment-setup-page">
      <div className="payment-card">
        <button className="ps-back-btn" onClick={onBack} aria-label="Back">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="38" height="38" fill="white" />
            <path
              d="M18.1094 29.6875L7.42188 19L18.1094 8.3125M8.90625 19H30.5781"
              stroke="black"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="payment-card-content">
            <h2 className="ps-title">Set up your credit or debit card</h2>

            <div className="ps-brands">
              <span className="ps-brand visa" />
              <span className="ps-brand mc" />
              <span className="ps-brand amex" />
              <span className="ps-brand rupay" />
            </div>

            <form className="ps-form" role="form" aria-label="Payment setup form" onSubmit={handleSubmit}>
              <div className="ps-input-row">
                <div className="ps-input-with-icon">
                  <input
                    className="ps-input"
                    type="text"
                    inputMode="numeric"
                    placeholder="Card number"
                    autoComplete="cc-number"
                    name="cardnumber"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                  />
                  <span className="ps-input-icon" />
                </div>
              </div>

              <div className="ps-two-cols">
                <div className="ps-input-row">
                  <div className="ps-input-with-icon">
                    <input
                      className="ps-input"
                      type="text"
                      placeholder="Expiry date (MM/YY)"
                      autoComplete="cc-exp"
                      name="exp-date"
                      value={expDate}
                      onChange={(e) => setExpDate(e.target.value)}
                      required
                    />
                    <span className="ps-input-icon calendar" />
                  </div>
                </div>
                <div className="ps-input-row">
                  <div className="ps-input-with-icon">
                    <input
                      className="ps-input"
                      type="password"
                      inputMode="numeric"
                      placeholder="CVV"
                      autoComplete="cc-csc"
                      name="cvc"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      required
                    />
                    <span className="ps-input-icon info" />
                  </div>
                </div>
              </div>

              <div className="ps-input-row">
                <input
                  className="ps-input"
                  type="text"
                  placeholder="Name on card"
                  autoComplete="cc-name"
                  name="cardholder"
                  value={nameOnCard}
                  onChange={(e) => setNameOnCard(e.target.value)}
                  required
                />
              </div>

              <div className="ps-plan-box">
                <div className="ps-plan-amount">{planPrice}</div>
                <div className="ps-plan-name">{selectedPlan}</div>
                <button type="button" className="ps-plan-change" onClick={onBack}>Change</button>
              </div>

              <p className="ps-note">
                Your payments will be processed internationally. Additional bank fees may apply.
              </p>

              <div className="ps-terms">
                <label className="ps-checkbox">
                  <input 
                    type="checkbox" 
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    required
                  />
                  <span>I agree.</span>
                </label>
                <p className="ps-legal">
                  By ticking the box below, you agree to our <a href="#">Terms of Use</a>, <a href="#">Privacy
                  Statement</a>, and that you are over 18. You also acknowledge our <a href="#">Recurring
                  Charges</a> and agree that we'll charge the membership fee currently <b>{planPrice}</b> to your payment method until you cancel. You may
                  cancel at any time to avoid future charges.
                </p>
              </div>

              {submitError && (
                <div className="ps-error-message">{submitError}</div>
              )}

              <button type="submit" className="ps-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : 'Start Membership'}
              </button>
            </form>

            <p className="ps-recaptcha">This page is protected by Google reCAPTCHA to ensure you're not a bot. <a href="#">Learn more</a>.</p>
          </div>
        </div>
    </div>
  );
}

export default PaymentSetup;
