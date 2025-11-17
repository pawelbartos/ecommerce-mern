import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaUserCircle, FaSearch, FaArrowLeft } from 'react-icons/fa';
import './Header.css';

const Header = ({ showSearch = true, showBack = false, hideLocation = false, darkMode = false, showSearchIcon = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldShowBack = showBack || (location.pathname !== '/');

  return (
    <div className={`header ${darkMode ? 'header-dark' : ''}`}>
      {shouldShowBack && (
        <div className="header-back-section">
          <FaArrowLeft className="back-icon" onClick={() => navigate(-1)} />
        </div>
      )}
      
      <div className="header-delivery-section">
        <div className="delivery-time">Delivery in 8 minutes</div>
        {!hideLocation && (
          <div className="location">
            Mumbai Central, Mumbai, Maharashtra, India
            <span className="dropdown-arrow">▼</span>
          </div>
        )}
        {!hideLocation && showSearch && (
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input type="text" placeholder='Search "curd"' className="search-input" />
          </div>
        )}
      </div>
      
      <div className="header-icon-section">
        {showSearchIcon ? (
          <FaSearch className="search-icon-header" onClick={() => {}} />
        ) : (
          <FaUserCircle className="profile-icon" onClick={() => navigate('/login')} />
        )}
      </div>
    </div>
  );
};

export default Header;

