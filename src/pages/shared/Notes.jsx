import React, { useState, useEffect } from 'react';
import styles from './Notes.module.css';
import { Plus, Trash2, Loader, Save, X } from 'lucide-react';
import axios from '../../api/axios';
import { useToast } from '../../components/Toast';

export const Notes = () => {
  const { toast } = useToast();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    heading: '',
    content: '',
    status: 'Draft'
  });

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/notes');
      setNotes(res.data.data || []);
    } catch (err) {
      console.error('Failed to fetch notes', err);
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
      const payload = {
        ...formData,
        date: new Date().toISOString()
      };

      const res = await axios.post('/notes', payload);
      toast.success('Note saved successfully!');
      
      setNotes([res.data.data, ...notes]);
      setShowForm(false);
      setFormData({ heading: '', content: '', status: 'Draft' });
      
    } catch (err) {
      console.error(err);
      toast.error('Error saving note');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;
    try {
      await axios.delete(`/notes/${id}`);
      setNotes(notes.filter(n => n._id !== id));
      toast.success('Note deleted');
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete note');
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Notes</h1>
          <p className={styles.subtitle}>Private notepad for your tasks, ideas, and reminders</p>
        </div>
        
        {!showForm && (
          <button className={styles.actionBtn} onClick={() => setShowForm(true)}>
            <Plus size={18} /> New Note
          </button>
        )}
      </div>

      {showForm && (
        <form className={styles.formCard} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Heading</label>
            <input 
              type="text" 
              name="heading" 
              className={styles.input} 
              value={formData.heading} 
              onChange={handleChange} 
              placeholder="E.g., Ideas for next week"
              required 
            />
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label}>Content</label>
            <textarea 
              name="content" 
              className={styles.textarea} 
              value={formData.content} 
              onChange={handleChange} 
              placeholder="Write your note here..."
              required 
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Status</label>
            <select name="status" className={styles.input} value={formData.status} onChange={handleChange}>
              <option value="Draft">Draft</option>
              <option value="Important">Important</option>
              <option value="Done">Done</option>
            </select>
          </div>

          <div className={styles.formActions}>
            <button type="button" className={styles.cancelBtn} onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button type="submit" className={styles.actionBtn} disabled={submitting}>
              {submitting ? <Loader className="animate-spin" size={18} /> : <Save size={18} />}
              Save Note
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex-center" style={{ minHeight: '300px' }}>
          <Loader className="animate-spin" size={32} color="var(--primary-color)" />
        </div>
      ) : (
        <div className={styles.notesGrid}>
          {notes.map(note => (
            <div key={note._id} className={styles.noteCard}>
              <div className={styles.noteHeader}>
                <div>
                  <h3 className={styles.noteTitle}>{note.heading}</h3>
                  <div className={styles.noteDate}>{new Date(note.createdAt).toLocaleDateString()}</div>
                </div>
                <button className={styles.deleteBtn} onClick={() => handleDelete(note._id)} title="Delete Note">
                  <Trash2 size={18} />
                </button>
              </div>
              
              <div className={styles.noteContent}>
                {note.content}
              </div>
              
              <div className={styles.noteFooter}>
                <span className={styles.statusBadge} style={{
                  backgroundColor: note.status === 'Important' ? 'rgba(255, 71, 87, 0.1)' : note.status === 'Done' ? 'rgba(46, 213, 115, 0.1)' : '',
                  color: note.status === 'Important' ? 'var(--danger-color)' : note.status === 'Done' ? 'var(--success-color)' : ''
                }}>
                  {note.status}
                </span>
              </div>
            </div>
          ))}

          {notes.length === 0 && !showForm && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
              <h3>No notes yet!</h3>
              <p>Click "New Note" to jot down your thoughts.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
