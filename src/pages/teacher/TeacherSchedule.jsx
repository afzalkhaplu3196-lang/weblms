import React, { useState, useEffect } from 'react';
import styles from './TeacherSchedule.module.css';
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

export const TeacherSchedule = () => {
  const [scheduleData, setScheduleData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      setLoading(true);
      const profileRes = await axios.get('/users/profile');
      const teacherId = profileRes.data.data?._id;
      
      if (teacherId) {
        const res = await axios.get(`/timetables/teacher/${teacherId}`);
        setScheduleData(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch schedule', err);
    } finally {
      setLoading(false);
    }
  };

  const getClassForSlot = (day, time) => {
    return scheduleData.find(s => s.day === day && s.time === time);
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
        <h1 className={styles.title}>My Timetable</h1>
        <p className={styles.subtitle}>Your teaching schedule for the week</p>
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
        {DAYS.map(day => (
          <div key={day} className={styles.dayColumn}>
            {TIMES.map(time => {
              const classBlock = getClassForSlot(day, time);
              
              if (time === "12:00 - 12:30") {
                 return <div key={`${day}-${time}`} className={styles.emptyBlock} style={{ backgroundColor: 'rgba(0,0,0,0.02)' }}>Break</div>;
              }

              if (classBlock) {
                return (
                  <div key={`${day}-${time}`} className={styles.classBlock} style={{ borderLeft: `4px solid ${classBlock.color}` }}>
                    <div className={styles.classTitle}>{classBlock.subject}</div>
                    <div className={styles.className} style={{ color: classBlock.color }}>{classBlock.className}</div>
                    <div className={styles.classTime}>
                      <Clock size={10} /> {classBlock.time}
                    </div>
                  </div>
                );
              }

              return <div key={`${day}-${time}`} className={styles.emptyBlock}>Free</div>;
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
