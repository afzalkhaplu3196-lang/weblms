import React, { useState, useEffect, useRef } from 'react';
import styles from './Header.module.css';
import { Search, Bell, MessageSquare, Loader, Clock, Moon, Sun, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const dropdownRef = useRef(null);

  const [isDarkMode, setIsDarkMode] = useState(
    document.documentElement.getAttribute('data-theme') === 'dark'
  );

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.removeAttribute('data-theme');
      setIsDarkMode(false);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    // Clock interval
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);

    // Close dropdown if clicked outside
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      clearInterval(timer);
    };
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`/notifications/active?role=${user?.role?.toLowerCase() || 'student'}`);
      setNotifications(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleNotifications = () => {
    const newState = !showNotifications;
    setShowNotifications(newState);
    if (newState) {
      fetchNotifications();
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <h2 className={styles.greeting}>{user?.name || 'User'} 👋</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '14px', marginLeft: '12px', borderLeft: '1px solid rgba(0,0,0,0.1)', paddingLeft: '12px' }}>
          <Clock size={16} />
          {formatTime(currentTime)}
        </div>
      </div>

      <div className={styles.searchContainer}>
        <Search size={18} className={styles.searchIcon} />
        <input 
          type="text" 
          placeholder="Search for students, classes, or reports..." 
          className={styles.searchInput}
        />
      </div>

      <div className={styles.rightSection} ref={dropdownRef}>
        
        {/* Dark Mode Toggle */}
        <button className={styles.iconBtn} onClick={toggleDarkMode} title="Toggle Dark Mode">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className={styles.iconBtn}>
          <MessageSquare size={20} />
        </button>
        <button className={styles.iconBtn} onClick={handleToggleNotifications}>
          <Bell size={20} />
          {notifications.length > 0 && <span className={styles.badge}></span>}
        </button>

        {showNotifications && (
          <div className={styles.notificationDropdown}>
            <div className={styles.dropdownHeader}>
              <span>Notifications</span>
            </div>
            <div className={styles.dropdownBody}>
              {loading ? (
                <div className="flex-center" style={{ padding: '32px' }}>
                  <Loader className="animate-spin" size={24} color="var(--primary-color)" />
                </div>
              ) : notifications.length > 0 ? (
                notifications.map(notif => (
                  <div key={notif._id} className={styles.notificationItem}>
                    <div className={styles.notificationTitle}>{notif.title}</div>
                    <div className={styles.notificationMessage}>{notif.message}</div>
                  </div>
                ))
              ) : (
                <div className={styles.emptyState}>No new notifications</div>
              )}
            </div>
          </div>
        )}

        <div className={styles.userProfile}>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user?.name || 'User'}</span>
            <span className={styles.userRole}>{user?.role || 'Guest'}</span>
          </div>
          <div className={styles.avatar}>
            {getInitials(user?.name)}
          </div>
        </div>

        {/* Logout Button */}
        <button className={styles.iconBtn} onClick={handleLogout} style={{ color: 'var(--danger-color)', marginLeft: '8px' }} title="Log Out">
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};
