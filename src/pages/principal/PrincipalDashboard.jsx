import React from 'react';
import styles from './PrincipalDashboard.module.css';
import { BentoCard } from '../../components/BentoCard';
import { ProgressBar } from '../../components/ProgressBar';
import { Trophy, Book, Calendar, Clock, Star, TrendingUp, FileText, ClipboardList, MessageSquare, Users, GraduationCap, Megaphone, CheckSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const PrincipalDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      {/* Main Bento Grid */}
      <div className="bento-grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
        
        {/* Quick Links Navigation Grid (Spans 12 columns) */}
        <BentoCard colSpan={12} rowSpan={1} className={styles.glassEffect}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '16px', padding: '8px' }}>
            {[
              { icon: <CheckSquare size={32} />, label: 'Management', color: 'var(--primary-color)', path: '/principal/management' },
              { icon: <TrendingUp size={32} />, label: 'Reports', color: '#888AFF', path: '/principal/reports' },
              { icon: <GraduationCap size={32} />, label: 'Admissions', color: 'var(--success-color)', path: '/principal/admissions' },
              { icon: <ClipboardList size={32} />, label: 'Syllabus Audit', color: 'var(--warning-color)', path: '/principal/syllabus' },
              { icon: <Megaphone size={32} />, label: 'Notices', color: 'var(--danger-color)', path: '/principal/notices' },
              { icon: <FileText size={32} />, label: 'My Notes', color: '#20bf6b', path: '/principal/notes' },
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

        {/* Academic Overview (Spans 8 columns) */}
        <BentoCard title="Academic Excellence Overview" colSpan={8} rowSpan={2} className={styles.glassEffect}>
          <div className={styles.performanceStats}>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--success-color)' }}><TrendingUp size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Institutional GPA</p>
                <h2 className={styles.statValue}>3.85</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--primary-color)' }}><Book size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Syllabus Progress</p>
                <h2 className={styles.statValue}>78% Avg</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--warning-color)' }}><Trophy size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Awards & Honors</p>
                <h2 className={styles.statValue}>18 Honors</h2>
              </div>
            </div>
          </div>
          <div className={styles.chartPlaceholder}>
            {/* Spatial Chart Mock */}
            <div className={styles.spatialBar} style={{ height: '65%' }}></div>
            <div className={styles.spatialBar} style={{ height: '85%' }}></div>
            <div className={styles.spatialBar} style={{ height: '70%' }}></div>
            <div className={styles.spatialBar} style={{ height: '95%' }}></div>
            <div className={styles.spatialBar} style={{ height: '80%' }}></div>
          </div>
        </BentoCard>

        {/* Target Progress / Streaks (Spans 4 columns) */}
        <BentoCard title="Quality Audit Streak" subtitle="Consistently High Standards" icon={<Star size={24} />} colSpan={4} rowSpan={1}>
          <div className={styles.streakContainer}>
            <h1 className={styles.streakDays}>94<span className={styles.streakText}>Index</span></h1>
            <ProgressBar progress={94} color="var(--warning-color)" label="Target: Top Tier Institution" />
          </div>
        </BentoCard>

        {/* Faculty Attendance Widget (Spans 4 columns) */}
        <BentoCard title="Faculty Attendance" colSpan={4} rowSpan={1}>
          <div className={styles.attendanceContainer}>
            <div className={styles.circularProgress}>
              <span>96%</span>
            </div>
            <div className={styles.attendanceDetails}>
              <p>Staff Present: <strong>82/85</strong></p>
              <p>On Leave: <strong>3 Staff</strong></p>
            </div>
          </div>
        </BentoCard>

        {/* Today's Schedule & Inspection (Spans 6 columns) */}
        <BentoCard title="Today's Campus Activities" icon={<Calendar size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.scheduleList}>
            <div className={styles.scheduleItem}>
              <div className={styles.timeIndicator}>
                <Clock size={14} /> <span>09:30 AM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>Academic Inspection & Rounds</h4>
                <p>Grade 10 & 12 Science Blocks</p>
              </div>
            </div>
            <div className={styles.scheduleItem}>
              <div className={styles.timeIndicator}>
                <Clock size={14} /> <span>11:00 AM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>Senior Faculty Review Meeting</h4>
                <p>Conference Room A • Head of Departments</p>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Pending Actions / Approvals (Spans 6 columns) */}
        <BentoCard title="Pending Approvals & Reviews" icon={<CheckSquare size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.assignmentList}>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Weekly Class Diaries Audit</h4>
                <p className={styles.dueUrgent}>12 Diaries Pending Verification</p>
              </div>
              <button className={styles.primaryBtn} onClick={() => navigate('/principal/management')}>Review</button>
            </div>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Student Discipline Appeal #402</h4>
                <p>Submitted by Grade 11 Coordinator</p>
              </div>
              <button className={styles.secondaryBtn} onClick={() => navigate('/principal/management')}>Inspect</button>
            </div>
          </div>
        </BentoCard>

      </div>
    </div>
  );
};
