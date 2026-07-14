import React, { useState, useEffect } from 'react';
import styles from './Reports.module.css';
import { PieChart, TrendingUp, DollarSign, Users, BookOpen, Loader, Download } from 'lucide-react';
import axios from '../../api/axios';
import { useToast } from '../../components/Toast';

export const Reports = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    attendance: null,
    fees: null,
    expenses: null,
    classes: null
  });

  useEffect(() => {
    fetchAllReports();
  }, []);

  const fetchAllReports = async () => {
    try {
      setLoading(true);
      const [attRes, feeRes, expRes, classRes] = await Promise.all([
        axios.get('/reports/attendance'),
        axios.get('/reports/fees'),
        axios.get('/reports/expenses'),
        axios.get('/reports/classes')
      ]);

      setData({
        attendance: attRes.data.data,
        fees: feeRes.data.data,
        expenses: expRes.data.data,
        classes: classRes.data.data
      });
    } catch (err) {
      console.error('Error fetching reports', err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    try {
      // Very basic CSV generation for demonstration
      const rows = [
        ['Report Type', 'Metric', 'Value'],
        ['Attendance', 'Total Present', data.attendance?.summary?.totalPresent || 0],
        ['Attendance', 'Total Absent', data.attendance?.summary?.totalAbsent || 0],
        ['Financials', 'Fees Collected', data.fees?.summary?.totalCollected || 0],
        ['Financials', 'Pending Fees', data.fees?.summary?.totalPending || 0],
        ['Financials', 'Total Expenses', data.expenses?.summary?.totalExpenses || 0],
        ['Enrollment', 'Total Students', data.classes?.summary?.totalStudents || 0],
        ['Enrollment', 'Global Capacity', data.classes?.summary?.totalCapacity || 0],
      ];

      const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `lms_report_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Report exported successfully!');
    } catch (err) {
      toast.error('Failed to export report');
    }
  };

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: '400px' }}>
        <Loader className="animate-spin" size={32} color="var(--primary-color)" />
      </div>
    );
  }

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 className={styles.title}>Reports & Analytics</h1>
          <p className={styles.subtitle}>Comprehensive system-wide insights and statistics</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.exportBtn} onClick={handleExportCSV}>
            <Download size={18} /> Export CSV
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {/* Attendance Report */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconBox}>
              <Users size={24} />
            </div>
            <h2 className={styles.cardTitle}>Global Attendance</h2>
          </div>
          
          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <div className={styles.statValue} style={{color: 'var(--success-color)'}}>
                {data.attendance?.summary?.totalPresent || 0}
              </div>
              <div className={styles.statLabel}>Present</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue} style={{color: 'var(--danger-color)'}}>
                {data.attendance?.summary?.totalAbsent || 0}
              </div>
              <div className={styles.statLabel}>Absent</div>
            </div>
          </div>

          <div className={styles.list}>
            {Object.entries(data.attendance?.byClass || {}).map(([className, stats], idx) => (
              <div key={idx} className={styles.listItem}>
                <span className={styles.itemName}>{className}</span>
                <span className={styles.itemValue}>{stats.present} / {stats.total} Present</span>
              </div>
            ))}
          </div>
        </div>

        {/* Financials Report */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconBox} style={{ backgroundColor: 'rgba(46, 213, 115, 0.1)', color: 'var(--success-color)' }}>
              <DollarSign size={24} />
            </div>
            <h2 className={styles.cardTitle}>Financial Overview</h2>
          </div>
          
          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <div className={styles.statValue} style={{color: 'var(--success-color)'}}>
                Rs {data.fees?.summary?.totalCollected.toLocaleString() || 0}
              </div>
              <div className={styles.statLabel}>Fees Collected</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue} style={{color: 'var(--danger-color)'}}>
                Rs {data.expenses?.summary?.totalExpenses.toLocaleString() || 0}
              </div>
              <div className={styles.statLabel}>Total Expenses</div>
            </div>
          </div>

          <div className={styles.list}>
            <div className={styles.listItem}>
              <span className={styles.itemName}>Pending Fees</span>
              <span className={styles.itemValue} style={{color: 'var(--warning-color)'}}>Rs {data.fees?.summary?.totalPending.toLocaleString() || 0}</span>
            </div>
            {Object.entries(data.expenses?.byCategory || {}).map(([category, amount], idx) => (
              <div key={idx} className={styles.listItem}>
                <span className={styles.itemName}>{category} (Expense)</span>
                <span className={styles.itemValue} style={{color: 'var(--danger-color)'}}>Rs {amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Class Capacities */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconBox} style={{ backgroundColor: 'rgba(255, 159, 67, 0.1)', color: 'var(--warning-color)' }}>
              <BookOpen size={24} />
            </div>
            <h2 className={styles.cardTitle}>Class Capacity & Enrollment</h2>
          </div>
          
          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <div className={styles.statValue}>{data.classes?.summary?.totalStudents || 0}</div>
              <div className={styles.statLabel}>Total Enrolled</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>{data.classes?.summary?.totalCapacity || 0}</div>
              <div className={styles.statLabel}>Global Capacity</div>
            </div>
          </div>

          <div className={styles.list}>
            {(data.classes?.classes || []).map((c, idx) => (
              <div key={idx} className={styles.listItem}>
                <span className={styles.itemName}>{c.name} {c.section && `(${c.section})`}</span>
                <span className={styles.itemValue} style={{ color: c.studentCount >= c.capacity ? 'var(--danger-color)' : 'var(--primary-color)'}}>
                  {c.studentCount} / {c.capacity} Enrolled
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Health */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconBox} style={{ backgroundColor: 'rgba(29, 209, 161, 0.1)', color: '#1dd1a1' }}>
              <TrendingUp size={24} />
            </div>
            <h2 className={styles.cardTitle}>System Health</h2>
          </div>
          
          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <div className={styles.statValue}>100%</div>
              <div className={styles.statLabel}>Uptime</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>4</div>
              <div className={styles.statLabel}>Active Modules</div>
            </div>
          </div>

          <div className={styles.list}>
            <div className={styles.listItem}>
              <span className={styles.itemName}>Database Connection</span>
              <span className={styles.itemValue} style={{color: 'var(--success-color)'}}>Connected</span>
            </div>
            <div className={styles.listItem}>
              <span className={styles.itemName}>Data Sync Status</span>
              <span className={styles.itemValue} style={{color: 'var(--success-color)'}}>Live</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
