import React, { useState, useEffect } from 'react';
import api from '../services/api';

const TeacherDashboard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newStudent, setNewStudent] = useState({ name: '', grade: 5, age: 10 });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await api.get('/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const addStudent = async (e) => {
    e.preventDefault();
    try {
      await api.post('/students', newStudent);
      setNewStudent({ name: '', grade: 5, age: 10 });
      fetchStudents();
    } catch (error) {
      console.error('Error adding student:', error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await api.delete(`/students/${id}`);
      fetchStudents();
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div>
      <h1 style={styles.title}>👩‍🏫 Teacher Dashboard</h1>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{students.length}</div>
          <div style={styles.statLabel}>Total Students</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>
            {students.filter(s => s.progress > 70).length}
          </div>
          <div style={styles.statLabel}>Excelling</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>
            {students.filter(s => s.progress < 40).length}
          </div>
          <div style={styles.statLabel}>Need Help</div>
        </div>
      </div>

      <div style={styles.formCard}>
        <h2 style={styles.formTitle}>Add New Student</h2>
        <form onSubmit={addStudent} style={styles.form}>
          <input
            type="text"
            placeholder="Student Name"
            value={newStudent.name}
            onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
            required
            className="input"
            style={styles.input}
          />
          <select
            value={newStudent.grade}
            onChange={(e) => setNewStudent({ ...newStudent, grade: parseInt(e.target.value) })}
            className="input"
            style={styles.input}
          >
            {[1,2,3,4,5,6,7,8,9,10].map(g => (
              <option key={g} value={g}>Grade {g}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Age"
            value={newStudent.age}
            onChange={(e) => setNewStudent({ ...newStudent, age: parseInt(e.target.value) })}
            required
            className="input"
            style={styles.input}
          />
          <button type="submit" className="btn btn-primary" style={styles.button}>
            Add Student
          </button>
        </form>
      </div>

      <div style={styles.listCard}>
        <h2 style={styles.listTitle}>Students List</h2>
        <div style={styles.studentGrid}>
          {students.map(student => (
            <div key={student._id} style={styles.studentCard}>
              <div style={styles.studentHeader}>
                <h3>{student.name}</h3>
                <span style={styles.gradeBadge}>Grade {student.grade}</span>
              </div>
              <p style={styles.studentInfo}>Age: {student.age}</p>
              <div style={styles.progressSection}>
                <div style={styles.progressLabel}>
                  <span>Progress</span>
                  <span>{student.progress || 0}%</span>
                </div>
                <div style={styles.progressBar}>
                  <div style={{...styles.progressFill, width: `${student.progress || 0}%`}} />
                </div>
              </div>
              <button
                onClick={() => deleteStudent(student._id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '1.2rem'
  },
  title: {
    marginBottom: '2rem'
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1rem',
    marginBottom: '2rem'
  },
  statCard: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  statNumber: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#667eea'
  },
  statLabel: {
    color: '#666',
    marginTop: '0.5rem'
  },
  formCard: {
    background: 'white',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '2rem'
  },
  formTitle: {
    marginBottom: '1rem'
  },
  form: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap'
  },
  input: {
    flex: 1,
    minWidth: '200px'
  },
  button: {
    padding: '0.8rem 2rem'
  },
  listCard: {
    background: 'white',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  listTitle: {
    marginBottom: '1.5rem'
  },
  studentGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem'
  },
  studentCard: {
    background: '#f8f9fa',
    padding: '1.5rem',
    borderRadius: '10px',
    border: '1px solid #e9ecef'
  },
  studentHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem'
  },
  gradeBadge: {
    background: '#e9ecef',
    padding: '0.3rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.9rem'
  },
  studentInfo: {
    color: '#666',
    marginBottom: '1rem'
  },
  progressSection: {
    marginBottom: '1rem'
  },
  progressLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    marginBottom: '0.3rem'
  },
  progressBar: {
    height: '6px',
    background: '#e9ecef',
    borderRadius: '3px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea, #764ba2)',
    transition: 'width 0.3s'
  },
  deleteBtn: {
    background: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
    width: '100%',
    fontSize: '0.9rem'
  }
};

export default TeacherDashboard;