import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCopy, faCheck } from '@fortawesome/free-solid-svg-icons';
import { getActivePromotions, applyPromoCode, getCart } from '../../api';
import './Deals.css';

const Deals = () => {
  const [copiedCodes, setCopiedCodes] = useState({});
  const [activeTab, setActiveTab] = useState('all');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [priceMax, setPriceMax] = useState(80);
  const [spiceLevel, setSpiceLevel] = useState(2);
  const [minRating, setMinRating] = useState(3);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applyingPromoId, setApplyingPromoId] = useState(null);
  const [promoMessage, setPromoMessage] = useState({ id: null, message: '', type: '' });

  // Fetch active promotions from API
  useEffect(() => {
    const fetchActivePromotions = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await getActivePromotions();
        
        // Handle different response formats
        let promotionsData = [];
        
        if (typeof data === 'string') {
          try {
            promotionsData = JSON.parse(data);
          } catch (e) {
            promotionsData = [];
          }
        } else if (Array.isArray(data)) {
          promotionsData = data;
        } else if (data && Array.isArray(data.items)) {
          promotionsData = data.items;
        } else if (data && Array.isArray(data.promotions)) {
          promotionsData = data.promotions;
        } else if (data && data.data && Array.isArray(data.data)) {
          promotionsData = data.data;
        } else {
          promotionsData = [];
        }
        
        // Map API response to component format
        const mappedDeals = promotionsData.map((promo, index) => ({
          id: promo.id || promo.promotion_id || promo._id || index + 1,
          title: promo.title || promo.name || promo.promotion_title || '',
          description: promo.description || promo.details || promo.promotion_description || '',
          couponCode: promo.coupon_code || promo.code || promo.couponCode || '',
          expirationDate: promo.expiration_date || promo.expires_at || promo.end_date || promo.expirationDate || '',
          isPopular: promo.is_popular || promo.isPopular || promo.featured || false,
          cuisine: promo.cuisine || promo.category || 'All',
          price: promo.price || promo.amount || 0,
          spiceLevel: promo.spice_level || promo.spiceLevel || 0,
          rating: promo.rating || promo.avg_rating || 0,
          tag: promo.tag || promo.type || 'all'
        }));
        
        setDeals(mappedDeals);
      } catch (err) {
        console.error('Error fetching active promotions:', err);
        setError(err.message || 'Failed to load promotions');
        setDeals([]);
      } finally {
        setLoading(false);
      }
    };

    fetchActivePromotions();
  }, []);

  const cuisines = useMemo(() => ['All', ...Array.from(new Set(deals.map(d => d.cuisine).filter(Boolean)))], [deals]);

  const CustomSelect = ({ value, options, onChange }) => {
    const [open, setOpen] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
      const onDocClick = (e) => {
        if (containerRef.current && !containerRef.current.contains(e.target)) {
          setOpen(false);
        }
      };
      document.addEventListener('mousedown', onDocClick);
      return () => document.removeEventListener('mousedown', onDocClick);
    }, []);

    const handleSelect = (opt) => {
      onChange(opt);
      setOpen(false);
    };

    return (
      <div className="custom-select" ref={containerRef}>
        <button type="button" className="custom-select-trigger" onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open}>
          <span>{value}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={`chevron ${open ? 'open' : ''}`}>
            <polyline points="6 9 12 15 18 9" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {open && (
          <ul className="custom-select-menu" role="listbox">
            {options.map(opt => (
              <li key={opt} role="option" aria-selected={opt === value}
                  className={`custom-select-option ${opt === value ? 'selected' : ''}`}
                  onClick={() => handleSelect(opt)}>
                {opt}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  const filteredDeals = useMemo(() => {
    return deals.filter(d =>
      (activeTab === 'all' ? true : d.tag === activeTab) &&
      (selectedCuisine === 'All' || d.cuisine === selectedCuisine) &&
      d.price <= priceMax &&
      d.spiceLevel <= spiceLevel &&
      d.rating >= minRating
    );
  }, [deals, activeTab, selectedCuisine, priceMax, spiceLevel, minRating]);

  const clearFilters = () => {
    setSelectedCuisine('All');
    setPriceMax(80);
    setSpiceLevel(2);
    setMinRating(3);
    setActiveTab('all');
  };

  const handleCopyCode = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedCodes(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedCodes(prev => ({ ...prev, [id]: false }));
    }, 2000);
  };

  const handleApplyCoupon = async (deal) => {
    if (!deal.couponCode) {
      setPromoMessage({ id: deal.id, message: 'No coupon code available', type: 'error' });
      setTimeout(() => setPromoMessage({ id: null, message: '', type: '' }), 3000);
      return;
    }

    try {
      setApplyingPromoId(deal.id);
      setPromoMessage({ id: null, message: '', type: '' });

      // Fetch cart to get order amount and dish IDs
      let orderAmount = 0;
      let dishIds = [];

      try {
        const cartData = await getCart();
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
      } catch (cartErr) {
        // If cart fetch fails, continue with default values
        console.log('Could not fetch cart, using default values');
      }

      const data = await applyPromoCode({
        promo_code: deal.couponCode,
        order_amount: orderAmount,
        dish_ids: dishIds
      });
      setPromoMessage({ id: deal.id, message: 'Promo code applied successfully!', type: 'success' });
      setTimeout(() => setPromoMessage({ id: null, message: '', type: '' }), 3000);
    } catch (err) {
      console.error('Error applying promo code:', err);
      setPromoMessage({ id: deal.id, message: err.message || 'Failed to apply promo code', type: 'error' });
      setTimeout(() => setPromoMessage({ id: null, message: '', type: '' }), 3000);
    } finally {
      setApplyingPromoId(null);
    }
  };

  return (
    <div className="deals-container">
      <div className="deals-content">
        <div className="deals-header">
          <div className="deals-tabs">
            <button className={`deals-tab ${activeTab==='all'?'active':''}`} onClick={() => setActiveTab('all')}>All</button>
            <button className={`deals-tab ${activeTab==='new'?'active':''}`} onClick={() => setActiveTab('new')}>New in Town</button>
            <button className={`deals-tab ${activeTab==='trending'?'active':''}`} onClick={() => setActiveTab('trending')}>Trending Dishes</button>
            <button className={`deals-tab ${activeTab==='underrated'?'active':''}`} onClick={() => setActiveTab('underrated')}>Underrated Picks</button>
          </div>

          <div className="deals-filters">
            <div className="filter-item">
              <label className="filter-label">Cuisine</label>
              <CustomSelect value={selectedCuisine} options={cuisines} onChange={setSelectedCuisine} />
            </div>

            <div className="filter-item">
              <label className="filter-label">Price Range: $20 - ${priceMax}</label>
              <input className="filter-range" type="range" min="20" max="80" step="5" value={priceMax} onChange={(e)=>setPriceMax(Number(e.target.value))} />
            </div>

            <div className="filter-item">
              <label className="filter-label">Spice Level: 1 - {spiceLevel}</label>
              <input className="filter-range" type="range" min="1" max="4" step="1" value={spiceLevel} onChange={(e)=>setSpiceLevel(Number(e.target.value))} />
            </div>

            <div className="filter-item">
              <label className="filter-label">Rating: {minRating} - 5 Stars</label>
              <input className="filter-range" type="range" min="1" max="5" step="0.5" value={minRating} onChange={(e)=>setMinRating(Number(e.target.value))} />
            </div>

            <button className="clear-filters" onClick={clearFilters}>Clear Filters</button>
          </div>
        </div>
        
        {loading && (
          <div className="deals-loading">Loading promotions...</div>
        )}
        {error && (
          <div className="deals-error">Error: {error}</div>
        )}
        {!loading && !error && filteredDeals.length === 0 && (
          <div className="deals-empty">No active promotions available at the moment.</div>
        )}
        {!loading && !error && filteredDeals.length > 0 && (
          <div className="deals-grid">
            {filteredDeals.map((deal) => (
              <div key={deal.id} className="deal-card">
                {deal.isPopular && (
                  <div className="popular-tag">Popular Offer</div>
                )}
                
                <h3 className="deal-title">{deal.title}</h3>
                <p className="deal-description">{deal.description}</p>
                
                <div className="coupon-section">
                  <div className="coupon-code-field">
                    <span className="coupon-code">{deal.couponCode}</span>
                    <button 
                      className="copy-btn"
                      onClick={() => handleCopyCode(deal.couponCode, deal.id)}
                    >
                      <FontAwesomeIcon 
                        icon={copiedCodes[deal.id] ? faCheck : faCopy} 
                        className="copy-icon"
                      />
                    </button>
                  </div>
                </div>
                
                {deal.expirationDate && (
                  <div className="expiration-date">
                    Expires: {deal.expirationDate}
                  </div>
                )}
                
                <button 
                  className="apply-coupon-btn"
                  onClick={() => handleApplyCoupon(deal)}
                  disabled={applyingPromoId === deal.id}
                >
                  {applyingPromoId === deal.id ? 'Applying...' : 'Apply Coupon'}
                </button>
                {promoMessage.id === deal.id && (
                  <div className={`promo-message ${promoMessage.type}`}>
                    {promoMessage.message}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Deals;
