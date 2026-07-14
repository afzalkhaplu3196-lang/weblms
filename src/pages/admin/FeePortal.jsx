import React, { useState, useEffect } from 'react';
import styles from './FeePortal.module.css';
import { Search, Plus, DollarSign, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import axios from '../../api/axios';

export const FeePortal = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const res = await axios.get('/fees');
        setFees(res.data.data || []);
      } catch (error) {
        console.error('Failed to fetch fees:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFees();
  }, []);

  const filteredFees = fees.filter(f => 
    (f.student?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
    (f.student?.roll_number || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPending = fees.reduce((acc, curr) => acc + (curr.total_dues > 0 ? curr.total_dues : 0), 0);

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Fee Portal</h1>
          <p className={styles.subtitle}>Manage student payments, invoices, and due dates</p>
        </div>
        <button className={styles.actionBtn}>
          <Plus size={18} /> Generate Invoice
        </button>
      </div>

      <div className={styles.dashboardGrid}>
        {/* Left Column - Main Table */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Student Fee Records</h2>
          
          <div className={styles.searchContainer}>
            <Search size={18} className={styles.searchIcon} />
            <input 
              type="text" 
              placeholder="Search by student name or roll number..." 
              className={styles.searchInput}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ overflowX: 'auto' }}>
            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
                <Loader size={32} className="animate-spin" color="var(--primary-color)" />
              </div>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Roll Number</th>
                    <th>Student</th>
                    <th>Dues</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFees.map(fee => (
                    <tr key={fee._id}>
                      <td style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{fee.student?.roll_number || 'N/A'}</td>
                      <td>
                        <div className={styles.studentInfo}>
                          <img src={fee.student?.profile_pic || `https://ui-avatars.com/api/?name=${encodeURIComponent(fee.student?.name || 'S')}`} alt={fee.student?.name} className={styles.avatar} />
                          <div>
                            <div className={styles.studentName}>{fee.student?.name}</div>
                            <div className={styles.studentGrade}>{fee.student?.class}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontWeight: 700 }}>PKR {fee.total_dues}</td>
                      <td>
                        <span className={`${styles.statusBadge} ${fee.total_dues > 0 ? styles['status-overdue'] : styles['status-paid']}`}>
                          {fee.total_dues > 0 ? 'PENDING' : 'CLEARED'}
                        </span>
                      </td>
                      <td>
                        <button className={styles.btnSmall}>View Ledger</button>
                      </td>
                    </tr>
                  ))}
                  {filteredFees.length === 0 && (
                    <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No fee records found.</td></tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Right Column - Quick Stats */}
        <div>
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Collection Overview</h2>
            
            <div className={styles.statRow}>
              <div className={styles.statInfo}>
                <h4>Pending Dues</h4>
                <h2>PKR {totalPending.toLocaleString()}</h2>
              </div>
              <div className={styles.statIcon} style={{ backgroundColor: 'rgba(255,165,2,0.1)' }}>
                <DollarSign color="var(--warning-color)" />
              </div>
            </div>

            <button className={styles.actionBtn} style={{ width: '100%', justifyContent: 'center', marginTop: '24px', backgroundColor: 'var(--surface-color)', color: 'var(--text-primary)', border: '1px solid rgba(0,0,0,0.1)', boxShadow: 'none' }}>
              Send Reminders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
