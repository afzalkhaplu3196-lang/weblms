import React, { useState } from 'react';
import styles from './Admissions.module.css';
import { ChevronRight, ChevronLeft, Check, UserPlus, Loader } from 'lucide-react';
import axios from '../../api/axios';
import { useToast } from '../../components/Toast';

const STEPS = ['Student Info', 'Parent Details', 'Academic Record', 'Review'];

export const Admissions = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    roll_number: '',
    dob: '',
    gender: 'Male',
    address: '',
    guardian_name: '',
    relationship: 'Father',
    contact: '',
    email: '',
    password: 'password123', // Default password for new student portals
    class_id: 'Grade 9',
    branch: 'Main Campus',
    last_school: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError(null);
      // Ensure the roll_number is provided. If not, generate a dummy one for testing.
      const payload = {
        ...formData,
        roll_number: formData.roll_number || `GR-${Math.floor(Math.random() * 10000)}`
      };
      
      await axios.post('/students', payload);
      toast.success('Student Enrolled successfully!');
      
      // Reset form
      setFormData({
        name: '', roll_number: '', dob: '', gender: 'Male', address: '',
        guardian_name: '', relationship: 'Father', contact: '', email: '', password: 'password123',
        class_id: 'Grade 9', branch: 'Main Campus', last_school: ''
      });
      setCurrentStep(0);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to enroll student. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>New Student Admission</h1>
        <p className={styles.subtitle}>Enroll a new student into the system</p>
      </div>

      <div className={styles.formContainer}>
        {/* Stepper */}
        <div className={styles.stepper}>
          {STEPS.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            
            return (
              <div key={step} className={`${styles.step} ${isActive ? styles.active : ''} ${isCompleted ? styles.completed : ''}`}>
                <div className={styles.stepNumber}>
                  {isCompleted ? <Check size={16} /> : index + 1}
                </div>
                <span className={styles.stepLabel}>{step}</span>
              </div>
            );
          })}
        </div>

        {error && <div style={{ color: 'var(--danger-color)', marginBottom: '20px', padding: '10px', backgroundColor: 'rgba(255,71,87,0.1)', borderRadius: '8px' }}>{error}</div>}

        {/* Step Content */}
        <div className={styles.stepContent}>
          {currentStep === 0 && (
            <div>
              <h2 className={styles.sectionTitle}>1. Basic Student Information</h2>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label>Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" />
                </div>
                <div className={styles.inputGroup}>
                  <label>GR Number / Roll No.</label>
                  <input type="text" name="roll_number" value={formData.roll_number} onChange={handleChange} placeholder="GR-1234" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Date of Birth</label>
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
                </div>
                <div className={styles.inputGroup}>
                  <label>Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange}>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                  <label>Home Address</label>
                  <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="123 Main St, City, Country" />
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div>
              <h2 className={styles.sectionTitle}>2. Parent / Guardian Details</h2>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label>Guardian Name</label>
                  <input type="text" name="guardian_name" value={formData.guardian_name} onChange={handleChange} placeholder="Jane Doe" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Relationship</label>
                  <select name="relationship" value={formData.relationship} onChange={handleChange}>
                    <option>Mother</option>
                    <option>Father</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label>Phone Number</label>
                  <input type="tel" name="contact" value={formData.contact} onChange={handleChange} placeholder="+1 234 567 8900" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Email Address (For Portal Login)</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="jane.doe@example.com" />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className={styles.sectionTitle}>3. Academic Assignment</h2>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label>Enrolling Class</label>
                  <select name="class_id" value={formData.class_id} onChange={handleChange}>
                    <option>Grade 9</option>
                    <option>Grade 10</option>
                    <option>Grade 11</option>
                    <option>Grade 12</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label>Campus / Branch</label>
                  <select name="branch" value={formData.branch} onChange={handleChange}>
                    <option>Main Campus</option>
                    <option>North Wing</option>
                  </select>
                </div>
                <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                  <label>Previous School (Optional)</label>
                  <input type="text" name="last_school" value={formData.last_school} onChange={handleChange} placeholder="Previous Institution Name" />
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ 
                width: '64px', height: '64px', borderRadius: '32px', 
                backgroundColor: 'rgba(46,213,115,0.1)', color: 'var(--success-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <Check size={32} />
              </div>
              <h2 className={styles.sectionTitle} style={{ border: 'none', marginBottom: '8px' }}>Ready to Enroll</h2>
              <p style={{ color: 'var(--text-secondary)' }}>You are about to enroll <strong>{formData.name || 'this student'}</strong> into <strong>{formData.class_id}</strong>. An account will be created automatically.</p>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className={styles.buttonRow}>
          <button 
            className={`${styles.btn} ${styles.btnSecondary}`} 
            onClick={prevStep}
            disabled={currentStep === 0 || loading}
          >
            <ChevronLeft size={16} /> Back
          </button>
          
          {currentStep < STEPS.length - 1 ? (
            <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={nextStep} disabled={loading}>
              Next Step <ChevronRight size={16} />
            </button>
          ) : (
            <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleSubmit} disabled={loading}>
              {loading ? <Loader size={16} className="animate-spin" /> : <><UserPlus size={16} /> Enroll Student</>}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
