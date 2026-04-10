import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './PaymentSetup.css';

function PaymentSetup() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPlan = location.state?.plan || 'Premium';
  
  // State
  const [planPrice, setPlanPrice] = useState('PKR 1,100/month');
  const [planData, setPlanData] = useState(null);
  const [cardNumber, setCardNumber] = useState('');
  const [expDate, setExpDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Mock active plan data
  useEffect(() => {
    const mockPlan = {
      name: selectedPlan,
      price: 1100,
      currency: 'PKR',
      period: 'month'
    };
    setPlanData(mockPlan);
    setPlanPrice(`${mockPlan.currency} ${mockPlan.price.toLocaleString()}/${mockPlan.period}`);
  }, [selectedPlan]);

  const onBack = () => navigate(-1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!termsAccepted) {
      setSubmitError('Please accept the terms and conditions to continue');
      return;
    }

    // Validate expiry date
    const expParts = expDate.split('/');
    let expMonth = null;
    let expYear = null;

    if (expParts.length === 2) {
      expMonth = parseInt(expParts[0].trim());
      const yearPart = expParts[1].trim();
      expYear = yearPart.length === 2 ? 2000 + parseInt(yearPart) : parseInt(yearPart);
    }

    if (!cardNumber || !expDate || !cvv || !nameOnCard) {
      setSubmitError('Please fill in all card details');
      return;
    }

    if (!expMonth || !expYear || expMonth < 1 || expMonth > 12) {
      setSubmitError('Please enter a valid expiry date (MM/YY or MM/YYYY)');
      return;
    }

    // Mock subscription processing
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);

      // Save subscription flags (mock)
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

      // Fallback
      navigate('/ai-picks', { state: { showTasteSurvey: true }, replace: true });
    }, 1500); // simulate API delay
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

          <p className="ps-recaptcha">
            This page is protected by Google reCAPTCHA to ensure you're not a bot. <a href="#">Learn more</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PaymentSetup;