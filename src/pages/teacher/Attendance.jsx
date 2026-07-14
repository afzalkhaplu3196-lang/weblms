import React, { useState, useEffect } from 'react';
import styles from './Attendance.module.css';
import { Save, Calendar, Check, X, Loader } from 'lucide-react';
import axios from '../../api/axios';
import { useToast } from '../../components/Toast';

export const Attendance = () => {
  const { toast } = useToast();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get('/students');
        const studentList = res.data.data || res.data;
        setStudents(studentList);
        
        // Initialize attendance map
        const initial = {};
        studentList.forEach(s => initial[s._id] = null);
        setAttendance(initial);
      } catch (err) {
        console.error('Failed to fetch students', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const markAttendance = (id, isPresent) => {
    setAttendance(prev => ({ ...prev, [id]: isPresent }));
  };

  const markAllPresent = () => {
    const updated = {};
    students.forEach(s => updated[s._id] = true);
    setAttendance(updated);
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      const records = students.map(s => ({
        student_id: s._id,
        status: attendance[s._id] === true ? 'present' : (attendance[s._id] === false ? 'absent' : 'leave')
      }));

      // Find unique class IDs (assuming one class for this example, or take from the first student)
      const class_id = students[0]?.class_id?._id || null;
      const payload = {
        class_id,
        date: new Date().toISOString(),
        records
      };

      await axios.post('/attendance', payload);
      toast.success('Attendance submitted successfully!');
    } catch (err) {
      console.error(err);
      toast.error('Error submitting attendance.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Daily Attendance</h1>
          <p className={styles.subtitle}>Mark student attendance for your classes</p>
        </div>
        <button className={styles.actionBtn} onClick={handleSubmit} disabled={submitting}>
          {submitting ? <Loader size={18} className="animate-spin" /> : <><Save size={18} /> Submit Register</>}
        </button>
      </div>

      <div className={styles.card}>
        <div className={styles.controls}>
          <div className={styles.classSelector}>
            <select>
              <option>All Students</option>
            </select>
          </div>
          
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <button 
              onClick={markAllPresent}
              style={{ background: 'none', border: 'none', color: 'var(--primary-color)', fontWeight: 600, cursor: 'pointer', fontSize: '13px' }}
            >
              Mark All Present
            </button>
            <div className={styles.dateDisplay}>
              <Calendar size={16} />
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
            <Loader size={32} className="animate-spin" color="var(--primary-color)" />
          </div>
        ) : (
          <div className={styles.studentsGrid}>
            {students.map(student => (
              <div key={student._id} className={styles.studentCard}>
                <div className={styles.studentInfo}>
                  <img src={student.profile_pic || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=random`} alt={student.name} className={styles.avatar} />
                  <div>
                    <div className={styles.studentName}>{student.name}</div>
                    <div className={styles.studentId}>{student.roll_number}</div>
                  </div>
                </div>
                
                <div className={styles.attendanceToggle}>
                  <button 
                    className={`${styles.toggleBtn} ${attendance[student._id] === true ? styles.present : ''}`}
                    onClick={() => markAttendance(student._id, true)}
                    title="Mark Present"
                  >
                    <Check size={18} />
                  </button>
                  <button 
                    className={`${styles.toggleBtn} ${attendance[student._id] === false ? styles.absent : ''}`}
                    onClick={() => markAttendance(student._id, false)}
                    title="Mark Absent"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            ))}
            {students.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                No students found.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
