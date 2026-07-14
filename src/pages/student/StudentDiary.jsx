import React, { useState, useEffect } from 'react';
import styles from './StudentDiary.module.css';
import { BookOpen, Calendar, Loader } from 'lucide-react';
import axios from '../../api/axios';

export const StudentDiary = () => {
  const [diaries, setDiaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const fetchDiary = async () => {
      try {
        setLoading(true);
        // 1. Get my profile to know my class_id
        const profileRes = await axios.get('/students/my-profile');
        const class_id = profileRes.data.data?.class_id?._id || profileRes.data.data?.class_id;
        
        if (class_id) {
          // 2. Fetch diary for my class, optionally filtered by date
          const diaryRes = await axios.get(`/diaries/${class_id}?date=${filterDate}`);
          setDiaries(diaryRes.data.data || []);
        }
      } catch (err) {
        console.error('Failed to fetch student diary', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDiary();
  }, [filterDate]);

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Homework Diary</h1>
        <p className={styles.subtitle}>Check your daily assignments and tasks</p>
      </div>

      <div className={styles.card}>
        <div className={styles.dateFilter}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={18} color="var(--text-secondary)" />
            <input 
              type="date" 
              className={styles.dateInput} 
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
            <Loader size={32} className="animate-spin" color="var(--primary-color)" />
          </div>
        ) : (
          <div className={styles.diaryGrid}>
            {diaries.map(d => (
              <div key={d._id} className={styles.diaryCard}>
                <div className={styles.diaryHeader}>
                  <div className={styles.iconWrapper}>
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <div className={styles.subjectName}>{d.subject}</div>
                    <div className={styles.dateBadge}>{new Date(d.date).toLocaleDateString()}</div>
                  </div>
                </div>
                
                <div className={styles.homeworkContent}>
                  {d.homework}
                </div>

                <div className={styles.teacherInfo}>
                  <img 
                    src={d.teacher_id?.profile_pic || `https://ui-avatars.com/api/?name=${encodeURIComponent(d.teacher_id?.name || 'Teacher')}&background=random`} 
                    alt="Teacher" 
                    className={styles.teacherAvatar} 
                  />
                  <span>Assigned by {d.teacher_id?.name || 'Teacher'}</span>
                </div>
              </div>
            ))}

            {diaries.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
                <BookOpen size={48} style={{ opacity: 0.2, margin: '0 auto 16px' }} />
                <h3>No homework for this date</h3>
                <p>You're all caught up! Enjoy your free time.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
