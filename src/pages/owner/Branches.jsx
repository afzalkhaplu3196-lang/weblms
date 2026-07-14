import React from 'react';
import styles from './Branches.module.css';
import { Building, MapPin, Users, DollarSign } from 'lucide-react';

const MOCK_BRANCHES = [
  {
    id: 1,
    name: 'Main Campus',
    location: 'City Center, Sector 4',
    students: 1250,
    staff: 85,
    revenue: '$124,500'
  },
  {
    id: 2,
    name: 'North Wing',
    location: 'Uptown Avenue',
    students: 850,
    staff: 45,
    revenue: '$82,000'
  },
  {
    id: 3,
    name: 'East Campus',
    location: 'Tech Park District',
    students: 350,
    staff: 24,
    revenue: '$34,200'
  }
];

export const Branches = () => {
  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Institution Branches</h1>
        <p className={styles.subtitle}>Overview of all operating campuses</p>
      </div>

      <div className={styles.branchesGrid}>
        {MOCK_BRANCHES.map(branch => (
          <div key={branch.id} className={styles.branchCard}>
            <div className={styles.imagePlaceholder}>
              <Building size={48} />
            </div>
            
            <div className={styles.cardContent}>
              <h2 className={styles.branchName}>{branch.name}</h2>
              <p className={styles.location}>
                <MapPin size={14} />
                {branch.location}
              </p>
              
              <div className={styles.statsGrid}>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>{branch.students}</span>
                  <span className={styles.statLabel}>Students</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>{branch.staff}</span>
                  <span className={styles.statLabel}>Staff</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statValue} style={{ color: 'var(--success-color)' }}>{branch.revenue}</span>
                  <span className={styles.statLabel}>Monthly Rev.</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
