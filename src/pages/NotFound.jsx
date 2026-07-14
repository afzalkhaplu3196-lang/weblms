import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';
import { ArrowLeft } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className={styles.container}>
      <div className={styles.errorCode}>404</div>
      <h1 className={styles.title}>Page Not Found</h1>
      <p className={styles.subtitle}>
        Oops! The page you are looking for does not exist. It might have been moved or deleted.
      </p>
      <Link to="/" className={styles.homeBtn}>
        <ArrowLeft size={20} /> Back to Dashboard
      </Link>
    </div>
  );
};
