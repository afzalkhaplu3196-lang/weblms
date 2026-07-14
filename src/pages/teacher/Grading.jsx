import React, { useState } from 'react';
import styles from './Grading.module.css';
import { Save, CheckCircle } from 'lucide-react';

const MOCK_ASSIGNMENTS = [
  { id: 1, title: 'Calculus Midterm', class: 'Grade 12 Math', total: 45, graded: 30 },
  { id: 2, title: 'Algebra Homework 4', class: 'Grade 10 Math', total: 38, graded: 38 },
  { id: 3, title: 'Trigonometry Quiz', class: 'Grade 11 Math', total: 40, graded: 0 },
];

const MOCK_STUDENTS = [
  { id: 'S001', name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?u=alex', grade: '88', status: 'graded' },
  { id: 'S002', name: 'Maria Garcia', avatar: 'https://i.pravatar.cc/150?u=maria', grade: '92', status: 'graded' },
  { id: 'S003', name: 'James Smith', avatar: 'https://i.pravatar.cc/150?u=james', grade: '', status: 'pending' },
  { id: 'S004', name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?u=emma', grade: '', status: 'pending' },
];

export const Grading = () => {
  const { toast } = useToast();
  const [activeAssignment, setActiveAssignment] = useState(MOCK_ASSIGNMENTS[0]);
  const [students, setStudents] = useState(MOCK_STUDENTS);

  const handleGradeChange = (id, newGrade) => {
    setStudents(students.map(s => {
      if (s.id === id) {
        return { ...s, grade: newGrade, status: newGrade ? 'graded' : 'pending' };
      }
      return s;
    }));
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Grading Portal</h1>
          <p className={styles.subtitle}>Enter and review grades for student assignments</p>
        </div>
        <button className={styles.actionBtn} onClick={() => toast.success('Grades saved successfully!')}>
          <Save size={18} /> Save Grades
        </button>
      </div>

      <div className={styles.dashboardGrid}>
        {/* Left - Grading Table */}
        <div className={styles.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 className={styles.cardTitle} style={{ marginBottom: 0 }}>{activeAssignment.title}</h2>
            <span className={styles.statusBadge} style={{ backgroundColor: 'rgba(93,95,239,0.1)', color: 'var(--primary-color)' }}>
              {activeAssignment.class}
            </span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Score / 100</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>
                      <div className={styles.studentInfo}>
                        <img src={student.avatar} alt={student.name} className={styles.avatar} />
                        <span className={styles.studentName}>{student.name}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>{student.id}</td>
                    <td>
                      <input 
                        type="text" 
                        className={styles.gradeInput} 
                        value={student.grade}
                        onChange={(e) => handleGradeChange(student.id, e.target.value)}
                        placeholder="--"
                      />
                    </td>
                    <td>
                      <span className={`${styles.statusBadge} ${styles[`status-${student.status}`]}`}>
                        {student.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right - Assignment Selector */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Select Assignment</h2>
          <div className={styles.assignmentList}>
            {MOCK_ASSIGNMENTS.map(assignment => (
              <div 
                key={assignment.id} 
                className={`${styles.assignmentItem} ${activeAssignment.id === assignment.id ? styles.active : ''}`}
                onClick={() => setActiveAssignment(assignment)}
              >
                <div className={styles.assignmentTitle}>{assignment.title}</div>
                <div className={styles.assignmentMeta}>
                  <span>{assignment.class}</span>
                  <span style={{ 
                    color: assignment.graded === assignment.total ? 'var(--success-color)' : 'var(--warning-color)',
                    display: 'flex', alignItems: 'center', gap: '4px'
                  }}>
                    {assignment.graded === assignment.total && <CheckCircle size={12} />}
                    {assignment.graded}/{assignment.total} Graded
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
