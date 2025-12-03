import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getUnreadCount } from '../../api';
import PersonalizeModal from '../PersonalizeModal/PersonalizeModal';
import logoImage from '../../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showPersonalizeModal, setShowPersonalizeModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };
  const handleAIPickClick = (e) => {
    e.preventDefault();
    try {
      sessionStorage.setItem('tasteOriginPath', location.pathname);
    } catch {
      // ignore storage errors
    }
    try {
      const authed = sessionStorage.getItem('isSignedIn') === '1';
      if (authed) {
        const hasSub = sessionStorage.getItem('hasSubscription') === '1' || localStorage.getItem('hasSubscription') === '1';
        if (hasSub) {
          navigate('/ai-picks', { replace: true });
        } else {
          navigate('/pricing', { replace: true });
        }
        return;
      }
    } catch {}
    setShowPersonalizeModal(true);
    closeMobileMenu();
  };

  const handleSignInClick = (e) => {
    e.preventDefault();
    navigate('/signin', { state: { from: location.pathname } });
  };

  const handleCloseModal = () => {
    setShowPersonalizeModal(false);
  };

  // Check sign-in status
  useEffect(() => {
    const checkSignInStatus = () => {
      const signedIn = sessionStorage.getItem('isSignedIn') === '1';
      setIsSignedIn(signedIn);
    };

    checkSignInStatus();
    // Listen for auth changes
    window.addEventListener('auth-change', checkSignInStatus);
    return () => window.removeEventListener('auth-change', checkSignInStatus);
  }, []);

  // Fetch unread notification count
  useEffect(() => {
    const fetchUnreadCount = async () => {
      const signedIn = sessionStorage.getItem('isSignedIn') === '1';
      
      if (!isSignedIn) {
        setUnreadCount(0);
        return;
      }

      try {
        const data = await getUnreadCount();
        
        // Handle different response formats
        let count = 0;
        
        if (typeof data === 'string') {
          try {
            const parsed = JSON.parse(data);
            count = parsed.count || parsed.unread_count || parsed.unreadCount || 0;
          } catch (e) {
            // If string is a number, parse it
            const num = parseInt(data, 10);
            count = isNaN(num) ? 0 : num;
          }
        } else if (typeof data === 'number') {
          count = data;
        } else if (data && typeof data === 'object') {
          count = data.count || data.unread_count || data.unreadCount || data.data || 0;
        }
        
        setUnreadCount(count);
      } catch (err) {
        console.error('Error fetching unread count:', err);
        setUnreadCount(0);
      }
    };

    fetchUnreadCount();
    
    // Refresh count every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <img src={logoImage} alt="KyaKhao" className="logo-image" />
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Right Icons */}
        <div className="navbar-icons">
          <div className="cart-container">
            {/* 🛒 Cart Icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.9897 9.70996H7.00977C6.59977 9.70996 6.25977 9.36996 6.25977 8.95996C6.25977 8.54996 6.59977 8.20996 7.00977 8.20996H16.9897C17.3997 8.20996 17.7397 8.54996 17.7397 8.95996C17.7397 9.36996 17.3997 9.70996 16.9897 9.70996Z" fill="#D42814"/>
<path d="M12 9.71027C11.59 9.71027 11.25 9.37027 11.25 8.96027V7.28027C11.25 6.87027 11.59 6.53027 12 6.53027C12.41 6.53027 12.75 6.87027 12.75 7.28027V8.96027C12.75 9.37027 12.41 9.71027 12 9.71027Z" fill="#D42814"/>
<path d="M7 17.4699C6.59 17.4699 6.25 17.1299 6.25 16.7199C6.25 16.3099 6.59 15.9699 7 15.9699C10.72 15.9699 13.75 12.8199 13.75 8.93994C13.75 8.52994 14.09 8.18994 14.5 8.18994C14.91 8.18994 15.25 8.52994 15.25 8.93994C15.25 13.6499 11.55 17.4699 7 17.4699Z" fill="#D42814"/>
<path d="M17.0012 17.4702C15.0312 17.4702 13.2012 16.4903 11.8612 14.7003C11.6112 14.3703 11.6812 13.9003 12.0112 13.6503C12.3412 13.4003 12.8112 13.4702 13.0612 13.8002C14.1212 15.2002 15.5212 15.9702 17.0112 15.9702C17.4212 15.9702 17.7612 16.3102 17.7612 16.7202C17.7612 17.1302 17.4112 17.4702 17.0012 17.4702Z" fill="#D42814"/>
<path d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H15C20.43 1.25 22.75 3.57 22.75 9V15C22.75 20.43 20.43 22.75 15 22.75ZM9 2.75C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V9C21.25 4.39 19.61 2.75 15 2.75H9Z" fill="#D42814"/>
</svg>

          </div>
          <div className="bell-container">
            <svg className="bell-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>
            )}
          </div>
          {isSignedIn ? (
            <Link to="/profile" className="sign-in-btn" onClick={closeMobileMenu}>Profile</Link>
          ) : (
            <a href="/signin" className="sign-in-btn" onClick={handleSignInClick}>Sign In</a>
          )}
        </div>

        {/* Navigation Links */}
        <div className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={closeMobileMenu}>Home</Link>
          <Link to="/explore" className={`nav-link ${location.pathname === '/explore' ? 'active' : ''}`} onClick={closeMobileMenu}>Explore</Link>
          <button className={`nav-link ${location.pathname === '/ai-picks' ? 'active' : ''}`} onClick={handleAIPickClick}>AI Picks</button>
          <Link to="/kitchen" className={`nav-link ${location.pathname === '/kitchen' ? 'active' : ''}`} onClick={closeMobileMenu}>Kitchen</Link>
          <Link to="/reservation" className={`nav-link ${location.pathname === '/reservation' ? 'active' : ''}`} onClick={closeMobileMenu}>Reservation</Link>
          <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`} onClick={closeMobileMenu}>Contact</Link>
        </div>
      </div>
      
      
      {/* Personalize Modal */}
      <PersonalizeModal
        isOpen={showPersonalizeModal}
        onClose={handleCloseModal}
      />
    </nav>
  );
};

export default Navbar;
