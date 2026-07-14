import React, { useState, useEffect } from 'react';
import styles from './Syllabus.module.css';
import { Loader, CheckCircle, Circle, BookOpen } from 'lucide-react';
import axios from '../../api/axios';
import { useAuthStore } from '../../store/authStore';

export const Syllabus = () => {
  const { user } = useAuthStore();
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [syllabusData, setSyllabusData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [classId, setClassId] = useState(null);

  // Determine role
  const isTeacher = user?.role === 'teacher';

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedSubject && classId) {
      fetchSyllabusDetails();
    }
  }, [selectedSubject, classId]);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const profileRes = await axios.get('/users/profile');
      let cid = null;

      // If student, get their class. If teacher, we might need a workaround 
      // but let's assume they pick from a list of classes or we just grab their first assigned class.
      // For simplicity in this demo, let's just grab the first available class they teach.
      if (!isTeacher) {
        cid = profileRes.data.data?.class_id;
      } else {
        // Teacher logic: fetch all timetables for teacher to get unique class IDs
        const tId = profileRes.data.data?._id;
        const ttRes = await axios.get(`/timetables/teacher/${tId}`);
        if (ttRes.data.data && ttRes.data.data.length > 0) {
           cid = ttRes.data.data[0].classId; // Pick first class they teach as default
        }
      }

      setClassId(cid);

      if (cid) {
        const subRes = await axios.get(`/syllabus/subjects?class_id=${cid}`);
        setSubjects(subRes.data.data || []);
        if (subRes.data.data && subRes.data.data.length > 0) {
          setSelectedSubject(subRes.data.data[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch subjects', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSyllabusDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`/syllabus/details?class_id=${classId}&subject=${selectedSubject}`);
      setSyllabusData(res.data.data);
    } catch (err) {
      console.error('Failed to fetch syllabus details', err);
      setSyllabusData(null);
    } finally {
      setLoading(false);
    }
  };

  const toggleMilestone = async (termId, milestoneId, currentStatus) => {
    if (!isTeacher) return;
    try {
      const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
      await axios.put(`/syllabus/milestone/${syllabusData._id}/${termId}/${milestoneId}`, {
        status: newStatus
      });
      // Refresh
      fetchSyllabusDetails();
    } catch (err) {
      console.error('Failed to update milestone', err);
    }
  };

  // Calculate progress
  let totalMilestones = 0;
  let completedMilestones = 0;

  if (syllabusData) {
    syllabusData.terms.forEach(t => {
      t.milestones.forEach(m => {
        totalMilestones++;
        if (m.status === 'completed') completedMilestones++;
      });
    });
  }

  const progressPct = totalMilestones === 0 ? 0 : Math.round((completedMilestones / totalMilestones) * 100);

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Course Syllabus</h1>
          <p className={styles.subtitle}>{isTeacher ? 'Track and update class curriculum progress' : 'Track your learning progress'}</p>
        </div>
        
        {subjects.length > 0 && (
          <select 
            className={styles.filterSelect} 
            value={selectedSubject} 
            onChange={e => setSelectedSubject(e.target.value)}
          >
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        )}
      </div>

      <div className={styles.card}>
        {loading ? (
           <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
             <Loader size={32} className="animate-spin" color="var(--primary-color)" />
           </div>
        ) : syllabusData ? (
           <>
             <div className={styles.progressContainer}>
               <div className={styles.progressHeader}>
                 <span>Overall Completion</span>
                 <span style={{ color: 'var(--primary-color)' }}>{progressPct}%</span>
               </div>
               <div className={styles.progressBarBg}>
                 <div className={styles.progressBarFill} style={{ width: `${progressPct}%` }}></div>
               </div>
             </div>

             {syllabusData.terms.map(term => (
               <div key={term._id} className={styles.termSection}>
                 <h2 className={styles.termTitle}>{term.termName}</h2>
                 <div className={styles.milestoneList}>
                   {term.milestones.map(m => (
                     <div key={m._id} className={styles.milestoneItem}>
                       <div className={styles.milestoneInfo}>
                         {m.status === 'completed' ? <CheckCircle size={20} color="var(--success-color)" /> : <Circle size={20} color="var(--text-tertiary)" />}
                         <span className={styles.milestoneTitle}>{m.title}</span>
                       </div>
                       
                       <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                         <span className={`${styles.statusBadge} ${styles['status-' + m.status]}`}>
                           {m.status.toUpperCase()}
                         </span>
                         
                         {isTeacher && m.status !== 'completed' && (
                           <button className={styles.actionBtn} onClick={() => toggleMilestone(term._id, m._id, m.status)}>
                             Mark Complete
                           </button>
                         )}
                       </div>
                     </div>
                   ))}
                   {term.milestones.length === 0 && (
                     <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>No chapters added to this term yet.</div>
                   )}
                 </div>
               </div>
             ))}
           </>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
            <BookOpen size={48} style={{ opacity: 0.2, margin: '0 auto 16px' }} />
            <h3>No Syllabus Found</h3>
            <p>The syllabus for this subject has not been uploaded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};
