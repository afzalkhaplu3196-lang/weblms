import React, { useState, useEffect } from 'react';
import styles from './Finances.module.css';
import { DollarSign, TrendingUp, TrendingDown, Download, Loader } from 'lucide-react';
import axios from '../../api/axios';

export const Finances = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFinances = async () => {
      try {
        const res = await axios.get('/dashboard/owner');
        setStats(res.data.data);
      } catch (err) {
        console.error('Failed to fetch finances', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFinances();
  }, []);

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Financial Ledger</h1>
        <p className={styles.subtitle}>Track revenue, expenses, and overall profit</p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
          <Loader size={32} className="animate-spin" color="var(--primary-color)" />
        </div>
      ) : stats ? (
        <>
          <div className={styles.summaryCards}>
            <div className={styles.card}>
              <div className={styles.iconWrapper} style={{ backgroundColor: 'rgba(93,95,239,0.1)' }}>
                <DollarSign color="var(--primary-color)" />
              </div>
              <div className={styles.cardInfo}>
                <h3>PKR {stats.currentMonthIncome?.toLocaleString()}</h3>
                <p>Total Revenue (MTD)</p>
              </div>
            </div>
            
            <div className={styles.card}>
              <div className={styles.iconWrapper} style={{ backgroundColor: 'rgba(255,71,87,0.1)' }}>
                <TrendingDown color="var(--danger-color)" />
              </div>
              <div className={styles.cardInfo}>
                <h3>PKR {stats.currentMonthExpense?.toLocaleString()}</h3>
                <p>Total Expenses (MTD)</p>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.iconWrapper} style={{ backgroundColor: 'rgba(46,213,115,0.1)' }}>
                <TrendingUp color="var(--success-color)" />
              </div>
              <div className={styles.cardInfo}>
                <h3>PKR {stats.netProfit?.toLocaleString()}</h3>
                <p>Net Profit (MTD)</p>
              </div>
            </div>
          </div>

          <div className={styles.ledgerSection}>
            <div className={styles.ledgerHeader}>
              <h2>Recent Overview</h2>
              <button className={styles.exportBtn}>
                <Download size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Export CSV
              </button>
            </div>
            
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Detailed ledger entries will be synced here from the latest API modifications.
            </div>
          </div>
        </>
      ) : (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Failed to load financial data.
        </div>
      )}
    </div>
  );
};
