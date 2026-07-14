import React, { useState, useEffect } from 'react';
import styles from './Grades.module.css';
import { Award, TrendingUp, BookOpen, Download, Loader } from 'lucide-react';
import axios from '../../api/axios';

export const Grades = () => {
  const [grades, setGrades] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Get student profile to get the student_id
        const profileRes = await axios.get('/students/my-profile');
        const studentProfile = profileRes.data.data;
        setProfile(studentProfile);

        // 2. Fetch marks for this student
        if (studentProfile && studentProfile._id) {
          const marksRes = await axios.get(`/marks/student/${studentProfile._id}`);
          setGrades(marksRes.data.data || []);
        }
      } catch (err) {
        console.error('Failed to fetch grades', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Calculate CGPA or Average if there are grades
  const totalObtained = grades.reduce((acc, curr) => acc + (curr.obtainedMarks || 0), 0);
  const totalMax = grades.reduce((acc, curr) => acc + (curr.totalMarks || 0), 0);
  const averagePercentage = totalMax > 0 ? ((totalObtained / totalMax) * 100).toFixed(1) : 0;
  
  let cgpa = 0.0;
  if (averagePercentage >= 90) cgpa = 4.0;
  else if (averagePercentage >= 80) cgpa = 3.5;
  else if (averagePercentage >= 70) cgpa = 3.0;
  else if (averagePercentage >= 60) cgpa = 2.5;
  else if (averagePercentage >= 50) cgpa = 2.0;

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Academic Grades</h1>
          <p className={styles.subtitle}>View your recent performance and report cards</p>
        </div>
        <button className={styles.btnSecondary}>
          <Download size={16} /> Download Transcript
        </button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
          <Loader size={32} className="animate-spin" color="var(--primary-color)" />
        </div>
      ) : (
        <>
          {/* Top Performance Overview */}
          <div className={styles.overviewGrid}>
            <div className={`${styles.overviewCard} ${styles.cgpaCard}`}>
              <div className={styles.cardIcon} style={{ color: 'white', backgroundColor: 'rgba(255,255,255,0.2)' }}>
                <Award size={24} />
              </div>
              <div className={styles.cardContent}>
                <p>Current CGPA</p>
                <h2>{cgpa > 0 ? cgpa.toFixed(2) : 'N/A'}</h2>
              </div>
            </div>

            <div className={styles.overviewCard}>
              <div className={styles.cardIcon} style={{ color: 'var(--success-color)', backgroundColor: 'rgba(46,213,115,0.1)' }}>
                <TrendingUp size={24} />
              </div>
              <div className={styles.cardContent}>
                <p>Average Percentage</p>
                <h2 style={{ color: 'var(--text-primary)' }}>{averagePercentage}%</h2>
              </div>
            </div>

            <div className={styles.overviewCard}>
              <div className={styles.cardIcon} style={{ color: 'var(--primary-color)', backgroundColor: 'rgba(93,95,239,0.1)' }}>
                <BookOpen size={24} />
              </div>
              <div className={styles.cardContent}>
                <p>Total Exams Taken</p>
                <h2 style={{ color: 'var(--text-primary)' }}>{grades.length}</h2>
              </div>
            </div>
          </div>

          {/* Detailed Grades Table */}
          <div className={styles.tableCard}>
            <h2 className={styles.cardTitle}>Recent Examination Results</h2>
            
            <div style={{ overflowX: 'auto' }}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Topic / Unit</th>
                    <th>Marks</th>
                    <th>Grade</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map(grade => (
                    <tr key={grade._id}>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{grade.subject}</td>
                      <td>{grade.topic || grade.unitName || 'General'}</td>
                      <td style={{ fontWeight: 500 }}>{grade.obtainedMarks} / {grade.totalMarks}</td>
                      <td>
                        <span className={`${styles.gradeBadge} ${styles[`grade-${grade.grade?.replace('+','Plus')}`]}`}>
                          {grade.grade}
                        </span>
                      </td>
                      <td>
                        <span style={{ 
                          color: grade.status === 'Pass' ? 'var(--success-color)' : 'var(--danger-color)',
                          fontWeight: 600,
                          fontSize: '13px'
                        }}>
                          {grade.status}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>
                        {new Date(grade.date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                  {grades.length === 0 && (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                        No examination results found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
