import React, { useState, useEffect } from 'react';
import styles from './Staff.module.css';
import { Search, Plus, Filter, Loader } from 'lucide-react';
import axios from '../../api/axios';

export const Staff = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const res = await axios.get('/staff');
        setStaffList(res.data.data || res.data); // Adjust based on API structure
      } catch (err) {
        console.error('Failed to fetch staff', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStaff();
  }, []);

  const filteredStaff = staffList.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (s.role && s.role.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Staff Directory</h1>
        <p className={styles.subtitle}>Manage teachers, administration, and support staff</p>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchContainer}>
          <Search size={18} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search by name, role, or ID..." 
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className={styles.btnSecondary}><Filter size={16} /> Filter</button>
          <button className={styles.btnPrimary}><Plus size={16} /> Add Staff</button>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
          <Loader size={32} className="animate-spin" color="var(--primary-color)" />
        </div>
      ) : (
        <div className={styles.staffGrid}>
          {filteredStaff.map(member => (
            <div key={member._id || member.id} className={styles.staffCard}>
              <img src={member.profile_pic || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=random`} alt={member.name} className={styles.avatar} />
              <h3 className={styles.staffName}>{member.name}</h3>
              <p className={styles.staffRole}>{member.role || 'Staff Member'}</p>
              
              <div className={styles.staffDetails}>
                <div className={styles.detailRow}>
                  <span style={{ fontWeight: 600 }}>ID:</span>
                  <span>{member.staff_id || member._id?.substring(0,6) || 'N/A'}</span>
                </div>
                <div className={styles.detailRow}>
                  <span style={{ fontWeight: 600 }}>Branch:</span>
                  <span>{member.branch || 'Main Campus'}</span>
                </div>
                <div className={styles.detailRow} style={{ marginTop: '16px' }}>
                  <span className={`${styles.statusIndicator} ${member.status === 'leave' ? styles['status-leave'] : styles['status-active']}`}>
                    <span style={{ 
                      width: '8px', height: '8px', borderRadius: '50%', 
                      backgroundColor: member.status === 'leave' ? 'var(--warning-color)' : 'var(--success-color)' 
                    }}></span>
                    {(member.status || 'active').toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {filteredStaff.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
              No staff members found matching your search.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
