import React, { useState, useEffect } from 'react';
import styles from './OwnerDashboard.module.css';
import { BentoCard } from '../../components/BentoCard';
import { ProgressBar } from '../../components/ProgressBar';
import { Trophy, Book, Calendar, Clock, Star, TrendingUp, FileText, Building2, DollarSign, Users, PieChart, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from '../../api/axios';

export const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    schoolName: 'Connect Edu Network',
    academicSession: '2025-2026',
    totalStudents: 3420,
    totalTeachers: 185,
    todaysCollection: 14500,
    pendingDues: 26500,
    presentStudents: 3150,
    presentTeachers: 178,
    pendingLeaves: 4,
    pendingComplaints: 3
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/dashboard/owner');
        if (response.data.success && response.data.data) {
          setStats(prev => ({ ...prev, ...response.data.data }));
        }
      } catch (error) {
        console.error('Using default owner stats due to connection error:', error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Main Bento Grid */}
      <div className="bento-grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
        
        {/* Quick Links Navigation Grid (Spans 12 columns) */}
        <BentoCard colSpan={12} rowSpan={1} className={styles.glassEffect}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '16px', padding: '8px' }}>
            {[
              { icon: <Building2 size={32} />, label: 'Branches', color: 'var(--primary-color)', path: '/owner/branches' },
              { icon: <DollarSign size={32} />, label: 'Finances', color: '#888AFF', path: '/owner/finances' },
              { icon: <Users size={32} />, label: 'Staff', color: 'var(--success-color)', path: '/owner/staff' },
              { icon: <PieChart size={32} />, label: 'Reports', color: 'var(--warning-color)', path: '/owner/reports' },
              { icon: <FileText size={32} />, label: 'My Notes', color: '#20bf6b', path: '/owner/notes' },
              { icon: <Calendar size={32} />, label: 'Calendar', color: 'var(--danger-color)', path: '/owner/calendar' },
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

        {/* Multi-Branch Financial Overview (Spans 8 columns) */}
        <BentoCard title="Multi-Branch Financial Overview" colSpan={8} rowSpan={2} className={styles.glassEffect}>
          <div className={styles.performanceStats}>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--success-color)' }}><DollarSign size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Total Collected</p>
                <h2 className={styles.statValue}>$124,500</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--primary-color)' }}><Building2 size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Active Branches</p>
                <h2 className={styles.statValue}>4 Campuses</h2>
              </div>
            </div>
            <div className={styles.statBox}>
              <div className={styles.statIcon} style={{ background: 'var(--warning-color)' }}><TrendingUp size={24} color="white" /></div>
              <div>
                <p className={styles.statLabel}>Net Margin</p>
                <h2 className={styles.statValue}>24.8%</h2>
              </div>
            </div>
          </div>
          <div className={styles.chartPlaceholder}>
            {/* Spatial Chart Mock */}
            <div className={styles.spatialBar} style={{ height: '55%' }}></div>
            <div className={styles.spatialBar} style={{ height: '70%' }}></div>
            <div className={styles.spatialBar} style={{ height: '85%' }}></div>
            <div className={styles.spatialBar} style={{ height: '65%' }}></div>
            <div className={styles.spatialBar} style={{ height: '95%' }}></div>
          </div>
        </BentoCard>

        {/* Target Progress / Streaks (Spans 4 columns) */}
        <BentoCard title="Revenue Growth Target" subtitle="Annual Financial Goal" icon={<Star size={24} />} colSpan={4} rowSpan={1}>
          <div className={styles.streakContainer}>
            <h1 className={styles.streakDays}>85%<span className={styles.streakText}>Reached</span></h1>
            <ProgressBar progress={85} color="var(--warning-color)" label="Annual Goal: $150,000" />
          </div>
        </BentoCard>

        {/* Combined Attendance Widget (Spans 4 columns) */}
        <BentoCard title="Combined Campus Attendance" colSpan={4} rowSpan={1}>
          <div className={styles.attendanceContainer}>
            <div className={styles.circularProgress}>
              <span>93%</span>
            </div>
            <div className={styles.attendanceDetails}>
              <p>Total Present: <strong>3,328/3,605</strong></p>
              <p>Active Staff: <strong>{stats.totalTeachers} Staff</strong></p>
            </div>
          </div>
        </BentoCard>

        {/* Today's Executive Schedule (Spans 6 columns) */}
        <BentoCard title="Executive Meeting Schedule" icon={<Calendar size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.scheduleList}>
            <div className={styles.scheduleItem}>
              <div className={styles.timeIndicator}>
                <Clock size={14} /> <span>10:00 AM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>Multi-Branch Performance & Audit Review</h4>
                <p>Main Campus • Branch Managers & Accounts</p>
              </div>
            </div>
            <div className={styles.scheduleItem}>
              <div className={styles.timeIndicator}>
                <Clock size={14} /> <span>03:30 PM</span>
              </div>
              <div className={styles.scheduleContent}>
                <h4>Infrastructure & Expansion Planning</h4>
                <p>North Wing • Executive Board</p>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* High-Priority Alerts & Complaints (Spans 6 columns) */}
        <BentoCard title="High-Priority Alerts & Complaints" icon={<AlertCircle size={24} />} colSpan={6} rowSpan={1}>
          <div className={styles.assignmentList}>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Main Campus HVAC Maintenance Issue</h4>
                <p className={styles.dueUrgent}>Reported by Facilities • Open Ticket</p>
              </div>
              <button className={styles.primaryBtn} onClick={() => navigate('/owner/branches')}>Inspect</button>
            </div>
            <div className={styles.assignmentItem}>
              <div className={styles.assignmentInfo}>
                <h4>Late Fee Discrepancy & Policy Review</h4>
                <p>Reported by Accounts Dept • In Progress</p>
              </div>
              <button className={styles.secondaryBtn} onClick={() => navigate('/owner/finances')}>Review</button>
            </div>
          </div>
        </BentoCard>

      </div>
    </div>
  );
};
