import React from 'react';
import styles from './AdminDashboard.module.css';
import { BentoCard } from '../../components/BentoCard';
import { ProgressBar } from '../../components/ProgressBar';
import { Trophy, Book, Calendar, Clock, Star, TrendingUp, FileText, ClipboardList, MessageSquare, Users, GraduationCap, DollarSign, Megaphone, CheckSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      {/* Main Bento Grid */}
      <div className="bento-grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
        
        {/* Quick Links Navigation Grid (Spans 12 columns) */}
        <BentoCard colSpan={12} rowSpan={1} className={styles.glassEffect}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '16px', padding: '8px' }}>
            {[
              { icon: <GraduationCap size={32} />, label: 'Admissions', color: 'var(--primary-color)', path: '/admin/admissions' },
              { icon: <DollarSign size={32} />, label: 'Fee Portal', color: '#888AFF', path: '/admin/fee' },
              { icon: <Megaphone size={32} />, label: 'Notices', color: 'var(--success-color)', path: '/admin/notices' },
              { icon: <CheckSquare size={32} />, label: 'Management', color: 'var(--warning-color)', path: '/admin/management' },
              { icon: <TrendingUp size={32} />, label: 'Reports', color: 'var(--danger-color)', path: '/admin/reports' },
              { icon: <FileText size={32} />, label: 'My Notes', color: '#20bf6b', path: '/admin/notes' },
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

        {/* Institutional Overview (Spans 8 columns) */}
        <BentoCard title="Institutional Performance Overview" colSpan={8} rowSpan={2} className={styles.glassEffect}>
          <div className={styles.performanceStats}>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--success-color)' }}><Users size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Total Enrolled</p>
                <h2 className={styles.statValue}>1,250</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--primary-color)' }}><GraduationCap size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Active Faculty</p>
                <h2 className={styles.statValue}>85 Staff</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--warning-color)' }}><DollarSign size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Fee Recovery Rate</p>
                <h2 className={styles.statValue}>88% Avg</h2>
              </div>
            </div>
          </div>
          <div className={styles.chartPlaceholder}>
            {/* Spatial Chart Mock */}
            <div className={styles.spatialBar} style={{ height: '70%' }}></div>
            <div className={styles.spatialBar} style={{ height: '85%' }}></div>
            <div className={styles.spatialBar} style={{ height: '60%' }}></div>
            <div className={styles.spatialBar} style={{ height: '95%' }}></div>
            <div className={styles.spatialBar} style={{ height: '88%' }}></div>
          </div>
        </BentoCard>

        {/* Admissions Streak / Target (Spans 4 columns) */}
        <BentoCard title="Admissions Target" subtitle="Annual Enrollment Goal" icon={<Star size={24} />} colSpan={4} rowSpan={1}>
          <div className={styles.streakContainer}>
            <h1 className={styles.streakDays}>88%<span className={styles.streakText}>Achieved</span></h1>
            <ProgressBar progress={88} color="var(--warning-color)" label="Next Milestone: 1,300 Students" />
          </div>
        </BentoCard>

        {/* Attendance Widget (Spans 4 columns) */}
        <BentoCard title="Daily Institutional Attendance" colSpan={4} rowSpan={1}>
          <div className={styles.attendanceContainer}>
            <div className={styles.circularProgress}>
              <span>92%</span>
            </div>
            <div className={styles.attendanceDetails}>
              <p>Students Present: <strong>1,150/1,250</strong></p>
              <p>Teachers Present: <strong>80/85</strong></p>
            </div>
          </div>
        </BentoCard>

        {/* Today's Schedule (Spans 6 columns) */}
        <BentoCard title="Today's Management Schedule" icon={<Calendar size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.scheduleList}>
            <div className={styles.scheduleItem}>
              <div className={styles.timeIndicator}>
                <Clock size={14} /> <span>09:00 AM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>New Admissions Counseling Review</h4>
                <p>Room 101 • Admissions Committee</p>
              </div>
            </div>
            <div className={styles.scheduleItem}>
              <div className={styles.timeIndicator}>
                <Clock size={14} /> <span>02:00 PM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>Fee Recovery & Budget Briefing</h4>
                <p>Conference Room • Accounts Dept</p>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Recent Actions / Applications (Spans 6 columns) */}
        <BentoCard title="Pending Management Actions" icon={<CheckSquare size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.assignmentList}>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Staff Leave Applications</h4>
                <p className={styles.dueUrgent}>5 Pending Approvals</p>
              </div>
              <button className={styles.primaryBtn} onClick={() => navigate('/admin/management')}>Approve</button>
            </div>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Unpaid Fee Reminder Dispatch</h4>
                <p>24 Defaulter Notices Ready</p>
              </div>
              <button className={styles.secondaryBtn} onClick={() => navigate('/admin/fee')}>Dispatch</button>
            </div>
          </div>
        </BentoCard>

      </div>
    </div>
  );
};
