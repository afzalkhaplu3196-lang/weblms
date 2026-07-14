import React, { useState, useEffect } from 'react';
import styles from './Schedule.module.css';
import { Clock, Loader } from 'lucide-react';
import axios from '../../api/axios';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TIMES = [
  "08:00 - 09:00",
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 12:30",
  "12:30 - 01:30",
  "01:30 - 02:30",
  "02:30 - 03:30"
];

export const Schedule = () => {
  const [scheduleData, setScheduleData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      setLoading(true);
      const profileRes = await axios.get('/users/profile');
      const classId = profileRes.data.data?.class_id;
      
      if (classId) {
        const res = await axios.get(`/timetables/${classId}`);
        setScheduleData(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch schedule', err);
    } finally {
      setLoading(false);
    }
  };

  const getDaySchedule = (day) => {
    return scheduleData.find(s => s.day_of_week === day);
  };

  if (loading) {
    return (
      <div className={`animate-fade-in ${styles.container}`} style={{ display: 'flex', justifyContent: 'center', paddingTop: '100px' }}>
        <Loader className="animate-spin" color="var(--primary-color)" size={32} />
      </div>
    );
  }

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Weekly Schedule</h1>
        <p className={styles.subtitle}>Your classes and activities for the week</p>
      </div>

      <div className={styles.scheduleGrid}>
        {/* Top Left Empty Cell */}
        <div></div>

        {/* Day Headers */}
        {DAYS.map(day => (
          <div key={day} className={styles.dayHeader}>{day}</div>
        ))}

        {/* Time Column */}
        <div className={styles.timeColumn}>
          {TIMES.map(time => (
            <div key={time} className={styles.timeSlot}>
               {time.split(' - ')[0]}
            </div>
          ))}
        </div>

        {/* Schedule Columns */}
        {DAYS.map(day => {
          const daySchedule = getDaySchedule(day);
          
          return (
            <div key={day} className={styles.dayColumn}>
              {TIMES.map((time, index) => {
                if (time === "12:00 - 12:30") {
                  return <div key={`${day}-${time}`} className={`${styles.classBlock} ${styles.breakBlock}`} style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.02)', color: 'var(--text-tertiary)', border: '1px dashed rgba(0,0,0,0.05)' }}>Break</div>;
                }
                
                // Assuming periods match indices (with break at index 4)
                let periodIndex = index;
                if (index > 4) periodIndex = index - 1;

                const block = daySchedule?.periods[periodIndex];

                if (block) {
                  return (
                    <div key={`${day}-${time}`} className={styles.classBlock} style={{ height: '80px' }}>
                      <div className={styles.classTitle}>{block.subject}</div>
                      <div className={styles.classTime}>
                        <Clock size={10} /> {time}
                      </div>
                      <div className={styles.classRoom} style={{ fontSize: '11px', marginTop: '4px', color: 'var(--primary-color)' }}>
                        {block.teacher_id?.name || 'TBA'}
                      </div>
                    </div>
                  );
                }

                return <div key={`${day}-${time}`} style={{ height: '80px', border: '1px dashed rgba(0,0,0,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)', fontSize: '12px' }}>Free</div>;
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
