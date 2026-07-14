import React, { useState, useEffect } from 'react';
import styles from './AcademicCalendar.module.css';
import { Calendar, Plus, Save, Loader, AlertTriangle, PartyPopper } from 'lucide-react';
import axios from '../../api/axios';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../components/Toast';

export const AcademicCalendar = () => {
  const { user } = useAuthStore();
  const { toast } = useToast();
  
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const isAdminOrOwner = user?.role === 'admin' || user?.role === 'owner';

  const [formData, setFormData] = useState({
    type: 'Event',
    heading: '',
    date: new Date().toISOString().split('T')[0],
    details: ''
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/calendars');
      setEvents(res.data.data || []);
    } catch (err) {
      console.error('Failed to fetch calendar', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await axios.post('/calendars', formData);
      toast.success('Event added successfully!');
      
      setShowForm(false);
      setFormData({
        type: 'Event',
        heading: '',
        date: new Date().toISOString().split('T')[0],
        details: ''
      });
      fetchEvents();
      
    } catch (err) {
      console.error(err);
      toast.error('Error adding event');
    } finally {
      setSubmitting(false);
    }
  };

  const getIcon = (type) => {
    switch(type) {
      case 'Holiday': return <PartyPopper size={16} />;
      case 'Exam': return <AlertTriangle size={16} />;
      default: return <Calendar size={16} />;
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Academic Calendar</h1>
          <p className={styles.subtitle}>Important dates, holidays, and examination schedules</p>
        </div>
        
        {isAdminOrOwner && !showForm && (
          <button className={styles.actionBtn} onClick={() => setShowForm(true)}>
            <Plus size={18} /> Add Event
          </button>
        )}
      </div>

      {showForm && (
        <form className={styles.formCard} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Event Type</label>
            <select name="type" className={styles.input} value={formData.type} onChange={handleChange}>
              <option value="Event">General Event</option>
              <option value="Holiday">Holiday</option>
              <option value="Exam">Examination</option>
            </select>
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label}>Title</label>
            <input 
              type="text" 
              name="heading" 
              className={styles.input} 
              value={formData.heading} 
              onChange={handleChange} 
              placeholder="E.g., Winter Break"
              required 
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Date</label>
            <input 
              type="date" 
              name="date" 
              className={styles.input} 
              value={formData.date} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Details (Optional)</label>
            <textarea 
              name="details" 
              className={styles.textarea} 
              value={formData.details} 
              onChange={handleChange} 
              placeholder="Provide more context..."
              style={{ minHeight: '80px' }}
            />
          </div>

          <div className={styles.formActions}>
            <button type="button" className={styles.cancelBtn} onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button type="submit" className={styles.actionBtn} disabled={submitting}>
              {submitting ? <Loader className="animate-spin" size={18} /> : <Save size={18} />}
              Save Event
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex-center" style={{ minHeight: '300px' }}>
          <Loader className="animate-spin" size={32} color="var(--primary-color)" />
        </div>
      ) : (
        <div className={styles.timeline}>
          {events.map((evt, idx) => (
            <div key={evt._id || idx} className={`${styles.eventCard} ${styles[evt.type]}`}>
              <div className={styles.eventIcon}>
                {getIcon(evt.type)}
              </div>
              
              <div className={styles.eventHeader}>
                <div>
                  <h3 className={styles.eventTitle}>{evt.heading}</h3>
                  <div className={styles.eventDate}>
                    {new Date(evt.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>
                <span className={`${styles.eventType} ${styles['type' + evt.type]}`}>
                  {evt.type}
                </span>
              </div>
              
              {evt.details && (
                <div className={styles.eventDetails}>
                  {evt.details}
                </div>
              )}
            </div>
          ))}

          {events.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
              <h3>No events scheduled</h3>
              <p>The academic calendar is currently empty.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
