import React, { useState, useEffect } from 'react';
import styles from './NoticeBoard.module.css';
import { Send, Trash2, Megaphone, Loader } from 'lucide-react';
import axios from '../../api/axios';
import { useToast } from '../../components/Toast';

export const NoticeBoard = () => {
  const { toast } = useToast();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    message: '',
    visible_from: new Date().toISOString().split('T')[0],
    visible_to: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0], // 1 week
    target_audience: 'Both'
  });

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await axios.get('/notifications');
      setNotices(res.data.data || []);
    } catch (err) {
      console.error('Failed to fetch notifications', err);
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
      const adminName = profileRes.data.data?.name || 'Admin';
      const adminId = profileRes.data.data?._id;

      const payload = {
        ...formData,
        published_by: adminId,
        published_by_name: adminName
      };

      await axios.post('/notifications', payload);
      toast.success('Announcement published successfully!');
      
      setFormData({ 
        ...formData, 
        title: '', 
        message: ''
      });
      fetchNotices();
      
    } catch (err) {
      console.error(err);
      toast.error('Error posting announcement');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this notice?')) return;
    try {
      await axios.delete(`/notifications/${id}`);
      setNotices(notices.filter(n => n._id !== id));
    } catch (err) {
      console.error('Failed to delete', err);
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Notice Board Management</h1>
        <p className={styles.subtitle}>Broadcast announcements to students and teachers</p>
      </div>

      <div className={styles.grid}>
        {/* Left - List of Announcements */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Recent Announcements</h2>
          {loading ? (
             <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
               <Loader className="animate-spin" color="var(--primary-color)" />
             </div>
          ) : (
             <div className={styles.noticeList}>
               {notices.map(n => (
                 <div key={n._id} className={styles.noticeCard}>
                   <div style={{ flex: 1 }}>
                     <div className={styles.noticeTitle}>{n.title}</div>
                     <p className={styles.noticeMessage}>{n.message}</p>
                     <div className={styles.noticeMeta}>
                       <span className={styles.badge} style={{ backgroundColor: 'rgba(93,95,239,0.1)', color: 'var(--primary-color)' }}>
                         Audience: {n.target_audience}
                       </span>
                       <span>From: {new Date(n.visible_from).toLocaleDateString()}</span>
                       <span>To: {new Date(n.visible_to).toLocaleDateString()}</span>
                     </div>
                   </div>
                   <button className={styles.deleteBtn} onClick={() => handleDelete(n._id)}>
                     <Trash2 size={18} />
                   </button>
                 </div>
               ))}
               {notices.length === 0 && (
                 <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '20px' }}>
                   No announcements published yet.
                 </div>
               )}
             </div>
          )}
        </div>

        {/* Right - Create New Announcement */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>New Announcement</h2>
          
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label>Audience</label>
              <select className={styles.input} name="target_audience" value={formData.target_audience} onChange={handleChange}>
                <option value="Both">Both Students & Teachers</option>
                <option value="Students">Only Students</option>
                <option value="Teachers">Only Teachers</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Title</label>
              <input 
                type="text" 
                className={styles.input} 
                name="title" 
                value={formData.title} 
                onChange={handleChange}
                placeholder="e.g. Sports Day Update"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Message</label>
              <textarea 
                className={`${styles.input} ${styles.textarea}`} 
                name="message" 
                value={formData.message} 
                onChange={handleChange}
                placeholder="Write the full announcement here..."
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>Visible From</label>
                <input type="date" className={styles.input} name="visible_from" value={formData.visible_from} onChange={handleChange} required />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>Visible To</label>
                <input type="date" className={styles.input} name="visible_to" value={formData.visible_to} onChange={handleChange} required />
              </div>
            </div>

            <button type="submit" className={styles.actionBtn} disabled={submitting}>
              {submitting ? <Loader size={18} className="animate-spin" /> : <><Megaphone size={18} /> Publish Notice</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
