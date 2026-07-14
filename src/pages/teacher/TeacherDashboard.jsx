import React from 'react';
import styles from './TeacherDashboard.module.css';
import { BentoCard } from '../../components/BentoCard';
import { ProgressBar } from '../../components/ProgressBar';
import { Trophy, Book, Calendar, Clock, Star, TrendingUp, FileText, ClipboardList, Users, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const TeacherDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      {/* Main Bento Grid */}
      <div className="bento-grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
        
        {/* Quick Links Navigation Grid (Spans 12 columns) */}
        <BentoCard colSpan={12} rowSpan={1} className={styles.glassEffect}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '16px', padding: '8px' }}>
            {[
              { icon: <Calendar size={32} />, label: 'Schedule', color: '#888AFF', path: '/teacher/schedule' },
              { icon: <Book size={32} />, label: 'Grading', color: 'var(--primary-color)', path: '/teacher/grading' },
              { icon: <Users size={32} />, label: 'Attendance', color: 'var(--success-color)', path: '/teacher/attendance' },
              { icon: <FileText size={32} />, label: 'Class Diary', color: 'var(--warning-color)', path: '/teacher/diary' },
              { icon: <ClipboardList size={32} />, label: 'Syllabus', color: 'var(--danger-color)', path: '/teacher/syllabus' },
              { icon: <FileText size={32} />, label: 'Notes', color: '#20bf6b', path: '/teacher/notes' },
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
        <BentoCard title="Faculty Performance Overview" colSpan={8} rowSpan={2} className={styles.glassEffect}>
          <div className={styles.performanceStats}>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--success-color)' }}><TrendingUp size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Active Classes</p>
                <h2 className={styles.statValue}>3 Classes</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--primary-color)' }}><Users size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Students Taught</p>
                <h2 className={styles.statValue}>128 Enrolled</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--warning-color)' }}><Trophy size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Avg Class Score</p>
                <h2 className={styles.statValue}>88.5%</h2>
              </div>
            </div>
          </div>
          <div className={styles.chartPlaceholder}>
            {/* Spatial Chart Mock */}
            <div className={styles.spatialBar} style={{ height: '75%' }}></div>
            <div className={styles.spatialBar} style={{ height: '88%' }}></div>
            <div className={styles.spatialBar} style={{ height: '65%' }}></div>
            <div className={styles.spatialBar} style={{ height: '92%' }}></div>
            <div className={styles.spatialBar} style={{ height: '84%' }}></div>
          </div>
        </BentoCard>

        {/* Gamification / Streaks (Spans 4 columns) */}
        <BentoCard title="Grading Efficiency" subtitle="Stay on top of assignments" icon={<Star size={24} />} colSpan={4} rowSpan={1}>
          <div className={styles.streakContainer}>
            <h1 className={styles.streakDays}>12<span className={styles.streakText}>Days</span></h1>
            <ProgressBar progress={85} color="var(--warning-color)" label="Next Badge: Master Grader" />
          </div>
        </BentoCard>

        {/* Attendance Widget (Spans 4 columns) */}
        <BentoCard title="Class Attendance" colSpan={4} rowSpan={1}>
          <div className={styles.attendanceContainer}>
            <div className={styles.circularProgress}>
              <span>95%</span>
            </div>
            <div className={styles.attendanceDetails}>
              <p>Students Present: <strong>122/128</strong></p>
              <p>Absent Today: <strong>6 Students</strong></p>
            </div>
          </div>
        </BentoCard>

        {/* Today's Schedule (Spans 6 columns) */}
        <BentoCard title="Today's Teaching Schedule" icon={<Calendar size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.scheduleList}>
            <div className={styles.scheduleItem}>
              <div className={styles.timeIndicator}>
                <Clock size={14} /> <span>09:00 AM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>Advanced Mathematics (Grade 12)</h4>
                <p>Room 302 • 45 Students</p>
              </div>
            </div>
            <div className={styles.scheduleItem}>
              <div className={styles.timeIndicator}>
                <Clock size={14} /> <span>11:30 AM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>Calculus I Lecture (Grade 11)</h4>
                <p>Room 304 • 38 Students</p>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Recent Assignments / Grading (Spans 6 columns) */}
        <BentoCard title="Pending Grading & Assignments" icon={<Book size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.assignmentList}>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Calculus Assignment 4 (G12)</h4>
                <p className={styles.dueUrgent}>15/45 Graded • Urgent</p>
              </div>
              <button className={styles.primaryBtn} onClick={() => navigate('/teacher/grading')}>Grade Now</button>
            </div>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Thermodynamics Lab Reports</h4>
                <p>0/38 Graded • Due Tomorrow</p>
              </div>
              <button className={styles.secondaryBtn} onClick={() => navigate('/teacher/grading')}>Review</button>
            </div>
          </div>
        </BentoCard>

      </div>
    </div>
  );
};
