import React from 'react';
import styles from './BentoCard.module.css';

export const BentoCard = ({ children, title, subtitle, icon, colSpan = 1, rowSpan = 1, className = '', noPadding = false }) => {
  return (
    <div 
      className={`${styles.card} ${className}`} 
      style={{
        gridColumn: `span ${colSpan}`,
        gridRow: `span ${rowSpan}`
      }}
    >
      {(title || icon) && (
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>{title}</h3>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {icon && <div className={styles.iconWrapper}>{icon}</div>}
        </div>
      )}
      <div className={`${styles.content} ${noPadding ? styles.noPadding : ''}`}>
        {children}
      </div>
    </div>
  );
};
