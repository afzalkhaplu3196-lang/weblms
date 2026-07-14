import React, { useState } from 'react';
import styles from './SideNav.module.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, Calendar, MessageSquare, Settings, LogOut, Building, Building2, DollarSign, FileText, UserPlus, GraduationCap, CheckSquare, CreditCard, ClipboardList, Megaphone, Moon, Sun, PieChart } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const SideNav = ({ role = 'student' }) => {
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const [isDarkMode, setIsDarkMode] = useState(
    document.documentElement.getAttribute('data-theme') === 'dark'
  );

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.removeAttribute('data-theme');
      setIsDarkMode(false);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getLinks = () => {
    switch (role) {
      case 'student':
        return [
          { name: 'Dashboard', path: '/student', icon: <LayoutDashboard size={20} /> },
          { name: 'Grades', path: '/student/grades', icon: <BookOpen size={20} /> },
          { name: 'Schedule', path: '/student/schedule', icon: <Calendar size={20} /> },
          { name: 'Diary', path: '/student/diary', icon: <BookOpen size={20} /> },
          { name: 'Syllabus', path: '/student/syllabus', icon: <ClipboardList size={20} /> },
          { name: 'Requests', path: '/student/requests', icon: <MessageSquare size={20} /> },
          { name: 'My Notes', path: '/student/notes', icon: <FileText size={20} /> },
          { name: 'Calendar', path: '/student/calendar', icon: <Calendar size={20} /> },
        ];
      case 'owner':
        return [
          { name: 'Dashboard', path: '/owner', icon: <LayoutDashboard size={20} /> },
          { name: 'Reports', path: '/owner/reports', icon: <PieChart size={20} /> },
          { name: 'Branches', path: '/owner/branches', icon: <Building2 size={20} /> },
          { name: 'Finances', path: '/owner/finances', icon: <DollarSign size={20} /> },
          { name: 'Staff', path: '/owner/staff', icon: <Users size={20} /> },
          { name: 'My Notes', path: '/owner/notes', icon: <FileText size={20} /> },
          { name: 'Calendar', path: '/owner/calendar', icon: <Calendar size={20} /> },
        ];
      case 'admin':
        return [
          { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
          { name: 'Reports', path: '/admin/reports', icon: <PieChart size={20} /> },
          { name: 'Admissions', path: '/admin/admissions', icon: <GraduationCap size={20} /> },
          { name: 'Fee Portal', path: '/admin/fee', icon: <DollarSign size={20} /> },
          { name: 'Notice Board', path: '/admin/notices', icon: <Megaphone size={20} /> },
          { name: 'Requests', path: '/admin/management', icon: <CheckSquare size={20} /> },
          { name: 'My Notes', path: '/admin/notes', icon: <FileText size={20} /> },
          { name: 'Calendar', path: '/admin/calendar', icon: <Calendar size={20} /> },
        ];
      case 'teacher':
        return [
          { name: 'Dashboard', path: '/teacher', icon: <LayoutDashboard size={20} /> },
          { name: 'Schedule', path: '/teacher/schedule', icon: <Calendar size={20} /> },
          { name: 'Grading', path: '/teacher/grading', icon: <BookOpen size={20} /> },
          { name: 'Attendance', path: '/teacher/attendance', icon: <Users size={20} /> },
          { name: 'Class Diary', path: '/teacher/diary', icon: <FileText size={20} /> },
          { name: 'Syllabus', path: '/teacher/syllabus', icon: <ClipboardList size={20} /> },
          { name: 'My Notes', path: '/teacher/notes', icon: <FileText size={20} /> },
          { name: 'Calendar', path: '/teacher/calendar', icon: <Calendar size={20} /> },
        ];
      case 'principal':
        return [
          { name: 'Dashboard', path: '/principal', icon: <LayoutDashboard size={20} /> },
          { name: 'Reports', path: '/principal/reports', icon: <PieChart size={20} /> },
          { name: 'Admissions', path: '/principal/admissions', icon: <GraduationCap size={20} /> },
          { name: 'Notice Board', path: '/principal/notices', icon: <Megaphone size={20} /> },
          { name: 'Management', path: '/principal/management', icon: <CheckSquare size={20} /> },
          { name: 'Syllabus Audit', path: '/principal/syllabus', icon: <ClipboardList size={20} /> },
          { name: 'My Notes', path: '/principal/notes', icon: <FileText size={20} /> },
          { name: 'Calendar', path: '/principal/calendar', icon: <Calendar size={20} /> },
        ];
      default:
        return [
          { name: 'Dashboard', path: `/${role}`, icon: <LayoutDashboard size={20} /> },
        ];
    }
  };

  const links = getLinks();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <div className={styles.logoBadge}>LMS</div>
        <span className={styles.logoText}>EduPlatform</span>
      </div>

      <nav className={styles.navMenu}>
        {links.map((link, index) => (
          <NavLink 
            key={index} 
            to={link.path} 
            end={link.path === `/${role}`}
            className={({ isActive }) => 
              isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
            }
          >
            <span className={styles.navIcon}>{link.icon}</span>
            <span className={styles.navText}>{link.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.sidebarFooter}>
        <button className={styles.navItem} onClick={toggleDarkMode}>
          <span className={styles.navIcon}>{isDarkMode ? <Sun size={20} /> : <Moon size={20} />}</span>
          <span className={styles.navText}>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <NavLink 
          to={`/${role}/settings`}
          className={({ isActive }) => 
            isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
          }
        >
          <span className={styles.navIcon}><Settings size={20} /></span>
          <span className={styles.navText}>Settings</span>
        </NavLink>
        <button className={`${styles.navItem} ${styles.logoutBtn}`} onClick={handleLogout}>
          <span className={styles.navIcon}><LogOut size={20} /></span>
          <span className={styles.navText}>Log Out</span>
        </button>
      </div>
    </aside>
  );
};
