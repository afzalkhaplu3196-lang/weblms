import React, { useState } from 'react';
import styles from './Settings.module.css';
import { User, Bell, Shield, Save, Loader } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../components/Toast';
import axios from '../../api/axios';

export const Settings = () => {
  const { user } = useAuthStore();
  const { toast } = useToast();
  
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const payload = {
        name: formData.name,
      };
      if (formData.password) {
        payload.password = formData.password;
      }
      
      await axios.put(`/users/${user._id}`, payload);
      toast.success('Profile updated successfully!');
      
      // Update local storage user if needed
      const storedUser = JSON.parse(localStorage.getItem('user'));
      storedUser.name = formData.name;
      localStorage.setItem('user', JSON.stringify(storedUser));
      
      setFormData(prev => ({...prev, password: ''}));
      
    } catch (err) {
      console.error(err);
      toast.error('Failed to update profile');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Account Settings</h1>
        <p className={styles.subtitle}>Manage your profile and system preferences</p>
      </div>

      <div className={styles.settingsCard}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <User size={20} className="text-primary" /> Profile Information
          </h2>
          <form onSubmit={handleUpdateProfile}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Full Name</label>
              <input 
                type="text" 
                name="name" 
                className={styles.input} 
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Email Address</label>
              <input 
                type="email" 
                name="email" 
                className={styles.input} 
                value={formData.email}
                disabled
              />
              <span style={{fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '4px', display: 'block'}}>
                Email cannot be changed directly. Contact an admin.
              </span>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Role</label>
              <input 
                type="text" 
                className={styles.input} 
                value={user?.role?.toUpperCase() || ''}
                disabled
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>New Password (Optional)</label>
              <input 
                type="password" 
                name="password" 
                className={styles.input} 
                value={formData.password}
                onChange={handleChange}
                placeholder="Leave blank to keep current password"
              />
            </div>

            <button type="submit" className={styles.saveBtn} disabled={submitting}>
              {submitting ? <Loader className="animate-spin" size={20} /> : <Save size={20} />}
              Save Changes
            </button>
          </form>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <Bell size={20} className="text-primary" /> Notifications
          </h2>
          <div className={styles.toggleRow}>
            <div>
              <div className={styles.toggleLabel}>Email Notifications</div>
              <div className={styles.toggleDesc}>Receive updates about tasks, grades, and events.</div>
            </div>
            <label style={{position: 'relative', display: 'inline-block', width: '40px', height: '24px'}}>
              <input type="checkbox" defaultChecked style={{opacity: 0, width: 0, height: 0}} />
              <span style={{
                position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'var(--primary-color)', transition: '.4s', borderRadius: '34px'
              }}></span>
              <span style={{
                position: 'absolute', content: '""', height: '16px', width: '16px', left: '20px', bottom: '4px',
                backgroundColor: 'white', transition: '.4s', borderRadius: '50%'
              }}></span>
            </label>
          </div>
          
          <div className={styles.toggleRow}>
            <div>
              <div className={styles.toggleLabel}>Browser Notifications</div>
              <div className={styles.toggleDesc}>Get push alerts while using the LMS dashboard.</div>
            </div>
            <label style={{position: 'relative', display: 'inline-block', width: '40px', height: '24px'}}>
              <input type="checkbox" defaultChecked style={{opacity: 0, width: 0, height: 0}} />
              <span style={{
                position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'var(--primary-color)', transition: '.4s', borderRadius: '34px'
              }}></span>
              <span style={{
                position: 'absolute', content: '""', height: '16px', width: '16px', left: '20px', bottom: '4px',
                backgroundColor: 'white', transition: '.4s', borderRadius: '50%'
              }}></span>
            </label>
          </div>
        </div>

      </div>
    </div>
  );
};
