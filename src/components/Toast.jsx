import React, { createContext, useContext, useState, useCallback } from 'react';
import styles from './Toast.module.css';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => {
  return useContext(ToastContext);
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto remove after 3 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = {
    success: (msg) => addToast(msg, 'success'),
    error: (msg) => addToast(msg, 'error'),
    info: (msg) => addToast(msg, 'info'),
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className={styles.toastContainer}>
        {toasts.map((t) => (
          <div key={t.id} className={`${styles.toast} ${styles[t.type]}`}>
            <div className={styles.iconWrapper}>
              {t.type === 'success' && <CheckCircle size={20} />}
              {t.type === 'error' && <XCircle size={20} />}
              {t.type === 'info' && <Info size={20} />}
            </div>
            <div className={styles.content}>
              <div className={styles.message}>{t.message}</div>
            </div>
            <button className={styles.closeBtn} onClick={() => removeToast(t.id)}>
              <X size={16} />
            </button>
            <div className={styles.progress}></div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
