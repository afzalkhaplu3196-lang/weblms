import React, { useState, useEffect } from 'react';
import styles from './Complaints.module.css';
import { Send, Loader } from 'lucide-react';
import axios from '../../api/axios';
import { useToast } from '../../components/Toast';

export const Complaints = () => {
  const { toast } = useToast();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'Leave Application'
  });

  useEffect(() => {
    fetchMyRequests();
  }, []);

  const fetchMyRequests = async () => {
    try {
      setLoading(true);
      const profileRes = await axios.get('/users/profile');
      const myId = profileRes.data.data?._id;
      
      if (myId) {
        const res = await axios.get(`/complaints?submitted_by=${myId}`);
        setRequests(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch requests', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const profileRes = await axios.get('/users/profile');
      const myId = profileRes.data.data?._id;
      const myName = profileRes.data.data?.name || 'Student';
      const myRole = profileRes.data.data?.role || 'Student';

      const payload = {
        ...formData,
        submitted_by: myId,
        submitted_by_name: myName,
        user_role: myRole
      };

      await axios.post('/complaints', payload);
      toast.success('Request submitted successfully!');
      
      setFormData({ ...formData, title: '', description: '' });
      fetchMyRequests();
      
    } catch (err) {
      console.error(err);
      toast.error('Error submitting request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Requests & Complaints</h1>
        <p className={styles.subtitle}>Submit leave applications or complaints to the administration</p>
      </div>

      <div className={styles.grid}>
        {/* Left - History */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>My Request History</h2>
          {loading ? (
             <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
               <Loader className="animate-spin" color="var(--primary-color)" />
             </div>
          ) : (
             <div className={styles.list}>
               {requests.map(req => (
                 <div key={req._id} className={styles.itemCard}>
                   <div className={styles.itemHeader}>
                     <span className={styles.itemTitle}>{req.title}</span>
                     <span className={`${styles.badge} ${styles['badge-' + req.status]}`}>{req.status}</span>
                   </div>
                   <p className={styles.itemBody}>{req.description}</p>
                   <div style={{ marginTop: '8px', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                     {req.type} | Submitted on {new Date(req.createdAt).toLocaleDateString()}
                   </div>
                 </div>
               ))}
               {requests.length === 0 && (
                 <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '20px' }}>
                   You have not submitted any requests.
                 </div>
               )}
             </div>
          )}
        </div>

        {/* Right - Create New */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>New Request</h2>
          
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label>Type of Request</label>
              <select className={styles.input} name="type" value={formData.type} onChange={handleChange}>
                <option value="Leave Application">Leave Application</option>
                <option value="Complaint">General Complaint</option>
                <option value="Other">Other Query</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Subject</label>
              <input 
                type="text" 
                className={styles.input} 
                name="title" 
                value={formData.title} 
                onChange={handleChange}
                placeholder="e.g. Leave for Family Event"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>
              <textarea 
                className={`${styles.input} ${styles.textarea}`} 
                name="description" 
                value={formData.description} 
                onChange={handleChange}
                placeholder="Write the details here..."
                required
              />
            </div>

            <button type="submit" className={styles.actionBtn} disabled={submitting}>
              {submitting ? <Loader size={18} className="animate-spin" /> : 'Submit Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
