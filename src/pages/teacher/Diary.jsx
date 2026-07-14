import React, { useState, useEffect } from 'react';
import styles from './Diary.module.css';
import { BookOpen, Send, Loader } from 'lucide-react';
import axios from '../../api/axios';
import { useToast } from '../../components/Toast';

export const Diary = () => {
  const { toast } = useToast();
  const [diaries, setDiaries] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    class_id: '',
    subject: '',
    homework: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch classes to populate dropdown
        const classRes = await axios.get('/classes');
        setClasses(classRes.data.data || []);
        
        if (classRes.data.data?.length > 0) {
          setFormData(prev => ({ ...prev, class_id: classRes.data.data[0]._id }));
        }

        // Fetch my diaries. Assuming teacher ID is stored or we use a general fetch
        const profileRes = await axios.get('/users/profile'); // Adjust to your actual profile route
        const myId = profileRes.data.data?._id;
        
        if (myId) {
           const diaryRes = await axios.get(`/diaries/teacher/${myId}`);
           setDiaries(diaryRes.data.data || []);
        } else {
           // Fallback if no specific teacher route:
           const allRes = await axios.get('/diaries'); // Make sure backend supports this if used
           setDiaries(allRes.data.data || []);
        }

      } catch (err) {
        console.error('Failed to fetch data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      
      const profileRes = await axios.get('/users/profile'); 
      const teacher_id = profileRes.data.data?._id;

      const payload = {
        ...formData,
        teacher_id,
        date: new Date().toISOString()
      };

      const res = await axios.post('/diaries', payload);
      toast.success('Homework posted successfully!');
      
      // Update local state
      setDiaries([res.data.data, ...diaries]);
      setFormData({ ...formData, subject: '', homework: '' });
      
    } catch (err) {
      console.error(err);
      toast.error('Error posting homework');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Class Diary</h1>
          <p className={styles.subtitle}>Post daily homework and assignments to your classes</p>
        </div>
      </div>

      <div className={styles.grid}>
        {/* Left - List of Diaries */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Recent Homework Posts</h2>
          {loading ? (
             <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
               <Loader className="animate-spin" color="var(--primary-color)" />
             </div>
          ) : (
             <div className={styles.diaryList}>
               {diaries.map(d => (
                 <div key={d._id} className={styles.diaryItem}>
                   <div className={styles.diaryHeader}>
                     <span className={styles.diarySubject}>{d.subject}</span>
                     <span className={styles.diaryDate}>{new Date(d.date).toLocaleDateString()}</span>
                   </div>
                   <div className={styles.diaryClass}>
                     {d.class_id?.name || 'Class Assigned'}
                   </div>
                   <p className={styles.diaryHomework}>{d.homework}</p>
                 </div>
               ))}
               {diaries.length === 0 && (
                 <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '20px' }}>
                   No homework posted yet.
                 </div>
               )}
             </div>
          )}
        </div>

        {/* Right - Create New Post */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>New Homework</h2>
          
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label>Select Class</label>
              <select 
                className={styles.input} 
                name="class_id" 
                value={formData.class_id} 
                onChange={handleChange}
                required
              >
                <option value="">-- Choose Class --</option>
                {classes.map(c => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Subject / Topic</label>
              <input 
                type="text" 
                className={styles.input} 
                name="subject" 
                value={formData.subject} 
                onChange={handleChange}
                placeholder="e.g. Mathematics - Chapter 5"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Homework Details</label>
              <textarea 
                className={`${styles.input} ${styles.textarea}`} 
                name="homework" 
                value={formData.homework} 
                onChange={handleChange}
                placeholder="Write the assignment details here..."
                required
              />
            </div>

            <button type="submit" className={styles.actionBtn} style={{ width: '100%', justifyContent: 'center' }} disabled={submitting}>
              {submitting ? <Loader size={18} className="animate-spin" /> : <><Send size={18} /> Post to Diary</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
