import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NotificationsPage.css';

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    type: 'interest',
    title: 'New Interest Received',
    message: 'Brooklyn Simmons showed interest in pairing with you (88% match).',
    time: '5m ago',
    unread: true,
  },
  {
    id: 2,
    type: 'match',
    title: "It's a Mutual Interest!",
    message: 'You and Timi Adebayo are both interested in sharing an apartment.',
    time: '1h ago',
    unread: true,
  },
  {
    id: 3,
    type: 'system',
    title: 'Identity Verified',
    message: 'Your account verification badge is now active on your profile.',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: 4,
    type: 'interest',
    title: 'Profile View Update',
    message: 'Ralph Edwards checked out your flatmate preferences.',
    time: '2d ago',
    unread: false,
  },
];

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState('all'); // 'all' | 'unread'

  const unreadCount = notifications.filter((n) => n.unread).length;
  const visibleList =
    filter === 'unread' ? notifications.filter((n) => n.unread) : notifications;

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <div className="notifications-page">
      <header className="notif-header">
        <button
          type="button"
          className="notif-back-btn"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          &#8249;
        </button>
        <h1>Notifications</h1>
        {unreadCount > 0 && (
          <button type="button" className="notif-mark-all" onClick={markAllRead}>
            Mark all read
          </button>
        )}
      </header>

      <div className="notif-tabs">
        <button
          type="button"
          className={`notif-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          type="button"
          className={`notif-tab ${filter === 'unread' ? 'active' : ''}`}
          onClick={() => setFilter('unread')}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {visibleList.length === 0 ? (
        <div className="notif-empty">
          <p>No notifications to show right now.</p>
        </div>
      ) : (
        <div className="notif-list">
          {visibleList.map((item) => (
            <div
              key={item.id}
              className={`notif-card ${item.unread ? 'unread' : ''}`}
              onClick={() => markAsRead(item.id)}
            >
              <div className="notif-icon-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00796b" strokeWidth="2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>

              <div className="notif-body">
                <div className="notif-top-row">
                  <h3>{item.title}</h3>
                  <span className="notif-time">{item.time}</span>
                </div>
                <p>{item.message}</p>
              </div>

              {item.unread && <span className="notif-unread-dot" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
