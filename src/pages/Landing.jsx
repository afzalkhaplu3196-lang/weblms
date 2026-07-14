import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Landing.module.css';
import { ArrowRight, BookOpen, Users, DollarSign, Calendar } from 'lucide-react';

export const Landing = () => {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <div className={styles.logoBadge}>LMS</div>
          EduPlatform
        </div>
        <Link to="/login" className={styles.loginBtn}>
          Sign In to Portal
        </Link>
      </nav>

      <main className={styles.hero}>
        <div className={styles.badge}>v2.0 Now Live</div>
        <h1 className={styles.title}>
          The Operating System for <span>Modern Education</span>
        </h1>
        <p className={styles.subtitle}>
          A fully integrated, cloud-based Learning Management System designed to empower students, equip teachers, and simplify administration.
        </p>
        
        <div className={styles.ctaGroup}>
          <Link to="/login" className={styles.primaryCta}>
            Enter Dashboard <ArrowRight size={20} />
          </Link>
          <a href="#features" className={styles.secondaryCta}>
            Explore Features
          </a>
        </div>
      </main>

      <section id="features" className={styles.features}>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>
            <BookOpen size={24} />
          </div>
          <h3 className={styles.featureTitle}>Academic Excellence</h3>
          <p className={styles.featureDesc}>
            Comprehensive syllabus tracking, real-time grading, and digital class diaries to keep students and teachers perfectly aligned.
          </p>
        </div>

        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>
            <DollarSign size={24} />
          </div>
          <h3 className={styles.featureTitle}>Financial Hub</h3>
          <p className={styles.featureDesc}>
            Automated fee collection, expense tracking, and deep-dive financial reports giving owners complete visibility into school health.
          </p>
        </div>

        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>
            <Users size={24} />
          </div>
          <h3 className={styles.featureTitle}>Role-Based Access</h3>
          <p className={styles.featureDesc}>
            Dedicated, customized dashboards for Students, Teachers, Admins, and Owners. Everyone sees exactly what they need to see.
          </p>
        </div>

        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>
            <Calendar size={24} />
          </div>
          <h3 className={styles.featureTitle}>Global Calendar</h3>
          <p className={styles.featureDesc}>
            A synchronized academic calendar that instantly pushes holidays, exams, and event notices to every single user in the network.
          </p>
        </div>
      </section>
    </div>
  );
};
