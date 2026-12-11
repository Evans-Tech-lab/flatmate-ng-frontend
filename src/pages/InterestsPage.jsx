import React from 'react';
import { useNavigate } from 'react-router-dom';
import './InterestsPage.css';

const MY_INTERESTS = [
  { id: 1, name: 'Timi Adebayo', match: 97, mutual: true, initials: 'TA' },
  { id: 2, name: 'Cameron Williamson', match: 85, mutual: false, initials: 'CW' },
  { id: 3, name: 'Marvin McKinney', match: 77, mutual: false, initials: 'MM' },
  { id: 4, name: 'Albert Flores', match: 67, mutual: false, initials: 'AF' },
];

const INTERESTED_IN_ME = [
  { id: 5, name: 'Brooklyn Simmons', match: 88, mutual: false, initials: 'BS' },
  { id: 6, name: 'Ralph Edwards', match: 75, mutual: false, initials: 'RE' },
  { id: 7, name: 'Cody Fisher', match: 72, mutual: false, initials: 'CF' },
  { id: 8, name: 'Darrell Steward', match: 65, mutual: false, initials: 'DS' },
];

function InterestCardList({ title, users, onSelectUser }) {
  return (
    <section className="interest-section">
      <h2 className="interest-section-title">{title}</h2>
      <div className="interest-card-group">
        {users.map((user) => (
          <button
            key={user.id}
            type="button"
            className="interest-row"
            onClick={() => onSelectUser && onSelectUser(user)}
          >
            <div className="interest-user-info">
              <div className="interest-avatar">{user.initials}</div>
              <span className="interest-user-name">{user.name}</span>
            </div>

            <div className="interest-match-meta">
              {user.mutual && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00796b" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              )}
              <span className="interest-score">{user.match}%</span>
              <span className="interest-chevron">&#8250;</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function InterestsPage({ onSelectUser }) {
  const navigate = useNavigate();

  return (
    <div className="interests-page">
      <header className="interests-header">
        <button
          type="button"
          className="interests-back-btn"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          &#8249;
        </button>
        <h1>Interests</h1>
      </header>

      <main className="interests-content">
        <InterestCardList
          title="My Interests"
          users={MY_INTERESTS}
          onSelectUser={onSelectUser}
        />
        <InterestCardList
          title="Interested in me"
          users={INTERESTED_IN_ME}
          onSelectUser={onSelectUser}
        />
      </main>

      <nav className="bottom-nav">
        <button type="button" className="bottom-nav-item" onClick={() => navigate('/matches')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span>Matches</span>
        </button>

        <button type="button" className="bottom-nav-item active" onClick={() => navigate('/interests')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span>Interest</span>
        </button>

        <button type="button" className="bottom-nav-item" onClick={() => navigate('/profile')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
}
