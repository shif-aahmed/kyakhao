import React from 'react';
import './LogoutConfirmModal.css';

const LogoutConfirmModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <div className="logout-confirm-overlay" onClick={onClose}>
      <div className="logout-confirm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="logout-confirm-header">
          <h2 className="logout-confirm-title">Confirm Logout</h2>
          <button className="logout-confirm-close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="logout-confirm-content">
          <div className="logout-confirm-icon">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M32 8C18.745 8 8 18.745 8 32C8 45.255 18.745 56 32 56C45.255 56 56 45.255 56 32C56 18.745 45.255 8 32 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M32 20V36M32 20L26 26M32 20L38 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="logout-confirm-message">
            Are you sure you want to logout?
          </p>
          <p className="logout-confirm-submessage">
            You'll need to sign in again to access your account.
          </p>
        </div>

        <div className="logout-confirm-actions">
          <button 
            className="logout-confirm-btn logout-confirm-cancel"
            onClick={onClose}
          >
            Cancel
          </button>
          <button 
            className="logout-confirm-btn logout-confirm-ok"
            onClick={handleConfirm}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutConfirmModal;

