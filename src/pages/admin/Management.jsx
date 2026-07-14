import React, { useState, useEffect } from 'react';
import styles from './Management.module.css';
import { Loader, CheckCircle, XCircle } from 'lucide-react';
import axios from '../../api/axios';
import { useToast } from '../../components/Toast';

export const Management = () => {
  const { toast } = useToast();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchComplaints();
  }, [filterType]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`/complaints?type=${filterType}`);
      setComplaints(res.data.data || []);
    } catch (err) {
      console.error('Failed to fetch complaints', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id, status) => {
    try {
      const profileRes = await axios.get('/users/profile');
      const adminName = profileRes.data.data?.name || 'Admin';
      const adminId = profileRes.data.data?._id;

      await axios.post(`/complaints/${id}/action`, {
        status,
        taken_by: adminId,
        taken_by_name: adminName,
        comment: `Request marked as ${status}`
      });

      // Update local state immediately
      setComplaints(complaints.map(c => 
        c._id === id ? { ...c, status } : c
      ));
      toast.success(`Request marked as ${status}`);
    } catch (err) {
      console.error('Failed to take action', err);
      toast.error('Failed to process request');
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Requests & Management</h1>
          <p className={styles.subtitle}>Review leave applications and complaints from staff and students</p>
        </div>
        <div className={styles.filters}>
          <select className={styles.filterSelect} value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="Leave Application">Leave Applications</option>
            <option value="Complaint">Complaints</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className={styles.card}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
            <Loader size={32} className="animate-spin" color="var(--primary-color)" />
          </div>
        ) : (
          <div className={styles.list}>
            {complaints.map(item => (
              <div key={item._id} className={styles.itemCard}>
                <div className={styles.itemHeader}>
                  <div className={styles.itemTitle}>{item.title}</div>
                  <div className={`${styles.badge} ${styles['badge-' + item.status]}`}>
                    {item.status}
                  </div>
                </div>
                
                <div className={styles.itemBody}>
                  {item.description}
                </div>

                <div className={styles.itemFooter}>
                  <div>
                    <strong>From:</strong> {item.submitted_by_name || 'Unknown'} <span style={{ opacity: 0.5 }}>({item.user_role})</span>
                    <br />
                    <strong>Type:</strong> {item.type} | <strong>Date:</strong> {new Date(item.createdAt).toLocaleDateString()}
                  </div>
                  
                  {item.status === 'Pending' && (
                    <div className={styles.actions}>
                      {item.type === 'Leave Application' ? (
                        <>
                          <button className={styles.btnApprove} onClick={() => handleAction(item._id, 'Approved')}><CheckCircle size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} /> Approve</button>
                          <button className={styles.btnReject} onClick={() => handleAction(item._id, 'Rejected')}><XCircle size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} /> Reject</button>
                        </>
                      ) : (
                        <button className={styles.btnApprove} onClick={() => handleAction(item._id, 'Resolved')}><CheckCircle size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} /> Mark Resolved</button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {complaints.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
                No requests found for this filter.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
