import React from 'react';
import styles from './ProgressBar.module.css';

export const ProgressBar = ({ progress = 0, color = 'var(--primary-color)', height = 8, label, showValue = true }) => {
  return (
    <div className={styles.container}>
      {(label || showValue) && (
        <div className={styles.header}>
          {label && <span className={styles.label}>{label}</span>}
          {showValue && <span className={styles.value} style={{ color }}>{progress}%</span>}
        </div>
      )}
      <div className={styles.track} style={{ height }}>
        <div 
          className={styles.fill} 
          style={{ width: `${progress}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};
