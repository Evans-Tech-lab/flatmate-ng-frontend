import React, { useState } from 'react';
import './BlockUserModal.css';

export function SafetyActionButtons({ onReportClick, onBlockClick }) {
  return (
    <div className="safety-action-row">
      <button type="button" className="btn-safety-report" onClick={onReportClick}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        Report
      </button>

      <button type="button" className="btn-safety-block" onClick={onBlockClick}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6M14 11v6" />
          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        </svg>
        Block
      </button>
    </div>
  );
}

export default function BlockUserModal({ isOpen, onClose, userName = 'this user', onConfirmBlock }) {
  const [isBlocked, setIsBlocked] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (onConfirmBlock) onConfirmBlock();
    setIsBlocked(true);
  };

  const handleClose = () => {
    setIsBlocked(false);
    onClose();
  };

  return (
    <div className="block-modal-overlay" onClick={handleClose}>
      <div className="block-modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="block-modal-close" onClick={handleClose} aria-label="Close">
          &times;
        </button>

        {!isBlocked ? (
          <>
            <h3 className="block-modal-title">Block User</h3>
            <p className="block-modal-text">
              Both of you won&apos;t see each others profile again. You can unblock this user in your profile.
            </p>

            <div className="block-modal-actions">
              <button type="button" className="btn-block-confirm" onClick={handleConfirm}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Block User
              </button>

              <button type="button" className="btn-block-cancel" onClick={handleClose}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h3 className="block-modal-title">User Blocked!</h3>
            <p className="block-modal-text">You have blocked {userName}</p>

            <div className="block-modal-actions">
              <button type="button" className="btn-block-cancel" onClick={handleClose}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Done
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
