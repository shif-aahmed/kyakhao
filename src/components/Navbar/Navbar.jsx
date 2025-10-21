import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faUser, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import logo from '../../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="navbar-logo">
            <img src={logo} alt="KuaKhao" className="logo-image" />
          </div>

          {/* Navigation Links - Desktop */}
          <div className="navbar-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/explore" className="nav-link">Explore</Link>
            <Link to="/ai-picks" className="nav-link">AI Picks</Link>
            <Link to="/kitchen" className="nav-link">Kitchen</Link>
            <Link to="/reservation" className="nav-link">Reservation</Link>
          </div>

          {/* Right Icons */}
          <div className="navbar-icons">
            <FontAwesomeIcon icon={faBell} className="navbar-icon" />
            <FontAwesomeIcon icon={faUser} className="navbar-icon" />
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={toggleSidebar}>
            <FontAwesomeIcon icon={isSidebarOpen ? faTimes : faBars} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
        <div className="sidebar-content">
          <div className="sidebar-header">
            <img src={logo} alt="KuaKhao" className="sidebar-logo" />
            <button className="sidebar-close" onClick={closeSidebar}>
              <FontAwesomeIcon icon={faTimes} />
            </button>
          </div>
          <div className="sidebar-links">
            <Link to="/" className="sidebar-link" onClick={closeSidebar}>Home</Link>
            <Link to="/explore" className="sidebar-link" onClick={closeSidebar}>Explore</Link>
            <Link to="/ai-picks" className="sidebar-link" onClick={closeSidebar}>AI Picks</Link>
            <Link to="/kitchen" className="sidebar-link" onClick={closeSidebar}>Kitchen</Link>
            <Link to="/reservation" className="sidebar-link" onClick={closeSidebar}>Reservation</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
