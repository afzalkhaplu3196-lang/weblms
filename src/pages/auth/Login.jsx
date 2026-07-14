import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.css';
import axios from '../../api/axios';
import { useAuthStore } from '../../store/authStore';
import { Lock, User, GraduationCap, Eye, EyeOff } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/auth/login', { email, password });
      
      if (response.data.token || response.data.success) {
        const token = response.data.token;
        const user = response.data.user || response.data;
        // Save to global state
        login(user, token);
        
        // Redirect based on role
        switch(user.role.toLowerCase()) {
          case 'admin':
            navigate('/admin');
            break;
          case 'owner':
            navigate('/owner');
            break;
          case 'teacher':
            navigate('/teacher');
            break;
          case 'principal':
            navigate('/principal');
            break;
          case 'student':
            navigate('/student');
            break;
          default:
            navigate('/student');
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftPanel}>
        <div className={styles.branding}>
          <div className={styles.logo}>
            <GraduationCap size={48} color="white" />
          </div>
          <h1>LMS System</h1>
          <p>Welcome to the ultimate learning management platform.</p>
        </div>
      </div>
      
      <div className={styles.rightPanel}>
        <div className={styles.loginBox}>
          <h2>Sign In</h2>
          <p className={styles.subtitle}>Enter your credentials to access your dashboard.</p>
          
          {error && <div className={styles.errorMessage}>{error}</div>}
          
          <form onSubmit={handleLogin} className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Email Address</label>
              <div className={styles.inputWrapper}>
                <User size={18} className={styles.inputIcon} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email" 
                  required 
                />
              </div>
            </div>
            
            <div className={styles.inputGroup}>
              <label>Password</label>
              <div className={styles.inputWrapper}>
                <Lock size={18} className={styles.inputIcon} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password" 
                  required 
                />
                <button
                  type="button"
                  className={styles.toggleIcon}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            
            <div className={styles.forgotPassword}>
              <a href="#">Forgot password?</a>
            </div>
            
            <button 
              type="submit" 
              className={styles.loginBtn}
              disabled={loading}
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
          
          {/* Default test credentials for dev */}
          <div className={styles.testCredentials}>
            <h4>Test Credentials:</h4>
            <p>Admin: admin@lms.com / 123456</p>
            <p>Owner: owner@lms.com / 123456</p>
            <p>Principal: principal@lms.com / 123456</p>
            <p>Teacher: teacher@lms.com / 123456</p>
            <p>Student: student@lms.com / 123456</p>
          </div>
        </div>
      </div>
    </div>
  );
};
