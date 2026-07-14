import React from 'react';
import styles from './StudentDashboard.module.css';
import { BentoCard } from '../../components/BentoCard';
import { ProgressBar } from '../../components/ProgressBar';
import { Bell, Search, Trophy, Book, Calendar, Clock, Star, TrendingUp, FileText, ClipboardList, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const StudentDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      {/* Main Bento Grid */}
      <div className="bento-grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
        
        {/* Quick Links Navigation Grid (Spans 12 columns) */}
        <BentoCard colSpan={12} rowSpan={1} className={styles.glassEffect}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '16px', padding: '8px' }}>
            {[
              { icon: <Book size={32} />, label: 'Grades', color: 'var(--primary-color)', path: '/student/grades' },
              { icon: <Calendar size={32} />, label: 'Schedule', color: '#888AFF', path: '/student/schedule' },
              { icon: <FileText size={32} />, label: 'Diary', color: 'var(--success-color)', path: '/student/diary' },
              { icon: <ClipboardList size={32} />, label: 'Syllabus', color: 'var(--warning-color)', path: '/student/syllabus' },
              { icon: <MessageSquare size={32} />, label: 'Requests', color: 'var(--danger-color)', path: '/student/requests' },
              { icon: <FileText size={32} />, label: 'Notes', color: '#20bf6b', path: '/student/notes' },
            ].map((link, idx) => (
              <div key={idx} onClick={() => navigate(link.path)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '16px', borderRadius: '16px', transition: 'all 0.2s' }} className={styles.quickLinkItem}>
                <div style={{ background: `${link.color}20`, color: link.color, padding: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {link.icon}
                </div>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{link.label}</span>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* Performance Overview (Spans 8 columns) */}
        <BentoCard title="Performance Overview" colSpan={8} rowSpan={2} className={styles.glassEffect}>
          <div className={styles.performanceStats}>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--success-color)' }}><TrendingUp size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Current GPA</p>
                <h2 className={styles.statValue}>3.8</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--primary-color)' }}><Book size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Courses</p>
                <h2 className={styles.statValue}>6 Active</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--warning-color)' }}><Trophy size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Achievements</p>
                <h2 className={styles.statValue}>12 Badges</h2>
              </div>
            </div>
          </div>
          <div className={styles.chartPlaceholder}>
            {/* Spatial Chart Mock */}
            <div className={styles.spatialBar} style={{ height: '60%' }}></div>
            <div className={styles.spatialBar} style={{ height: '80%' }}></div>
            <div className={styles.spatialBar} style={{ height: '40%' }}></div>
            <div className={styles.spatialBar} style={{ height: '90%' }}></div>
            <div className={styles.spatialBar} style={{ height: '70%' }}></div>
          </div>
        </BentoCard>

        {/* Gamification / Streaks (Spans 4 columns) */}
        <BentoCard title="Learning Streak" subtitle="Keep it up!" icon={<Star size={24} />} colSpan={4} rowSpan={1}>
          <div className={styles.streakContainer}>
            <h1 className={styles.streakDays}>14<span className={styles.streakText}>Days</span></h1>
            <ProgressBar progress={70} color="var(--warning-color)" label="Next Badge: Scholar" />
          </div>
        </BentoCard>

        {/* Attendance Widget (Spans 4 columns) */}
        <BentoCard title="Attendance" colSpan={4} rowSpan={1}>
          <div className={styles.attendanceContainer}>
            <div className={styles.circularProgress}>
              <span>92%</span>
            </div>
            <div className={styles.attendanceDetails}>
              <p>Present: <strong>45 days</strong></p>
              <p>Absent: <strong>3 days</strong></p>
            </div>
          </div>
        </BentoCard>

        {/* Upcoming Classes (Spans 6 columns) */}
        <BentoCard title="Today's Schedule" icon={<Calendar size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.scheduleList}>
            <div className={styles.scheduleItem}>
              <div className={styles.timeBlock}>
                <Clock size={14} /> <span>09:00 AM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>Advanced Mathematics</h4>
                <p>Room 302 • Prof. Sarah</p>
              </div>
            </div>
            <div className={styles.scheduleItem}>
              <div className={styles.timeBlock}>
                <Clock size={14} /> <span>11:30 AM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>Physics Lab</h4>
                <p>Lab 4 • Dr. Heisenberg</p>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Recent Assignments (Spans 6 columns) */}
        <BentoCard title="Pending Assignments" icon={<Book size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.assignmentList}>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Calculus Assignment 4</h4>
                <p className={styles.dueUrgent}>Due Tomorrow</p>
              </div>
              <button className={styles.primaryBtn}>Submit</button>
            </div>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Thermodynamics Report</h4>
                <p>Due in 3 days</p>
              </div>
              <button className={styles.secondaryBtn}>Start</button>
            </div>
          </div>
        </BentoCard>

      </div>
    </div>
  );
};
