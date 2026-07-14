import React, { useState, useEffect } from 'react';
import styles from './StudentNoticeBoard.module.css';
import { Megaphone, Calendar, Loader } from 'lucide-react';
import axios from '../../api/axios';

export const StudentNoticeBoard = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        setLoading(true);
        // role query tells backend to only fetch 'Both' or 'Students' audience
        const res = await axios.get('/notifications/active?role=student');
        setNotices(res.data.data || []);
      } catch (err) {
        console.error('Failed to fetch active notices', err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotices();
  }, []);

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>School Notice Board</h1>
        <p className={styles.subtitle}>Stay updated with the latest announcements</p>
      </div>

      <div className={styles.card}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
            <Loader size={32} className="animate-spin" color="var(--primary-color)" />
          </div>
        ) : (
          <div className={styles.noticeGrid}>
            {notices.map(n => (
              <div key={n._id} className={styles.noticeCard}>
                <div className={styles.noticeHeader}>
                  <div className={styles.iconWrapper}>
                    <Megaphone size={20} />
                  </div>
                  <div>
                    <div className={styles.noticeTitle}>{n.title}</div>
                    <div className={styles.noticeDate}>
                      <Calendar size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                      Posted: {new Date(n.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                <div className={styles.noticeContent}>
                  {n.message}
                </div>

                <div className={styles.authorInfo}>
                  <span style={{ backgroundColor: 'var(--text-primary)', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '10px' }}>
                    ADMIN
                  </span>
                  Published by {n.published_by_name || 'Management'}
                </div>
              </div>
            ))}

            {notices.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
                <Megaphone size={48} style={{ opacity: 0.2, margin: '0 auto 16px' }} />
                <h3>No active announcements</h3>
                <p>You're all caught up with the latest news.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
