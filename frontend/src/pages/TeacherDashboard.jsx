import React, { useState, useEffect } from 'react';
import api from '../services/api';

const TeacherDashboard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newStudent, setNewStudent] = useState({ name: '', grade: 5, age: 10 });
  const [editingStudent, setEditingStudent] = useState(null);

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
      alert('Failed to add student');
    }
  };

  const deleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await api.delete(`/students/${id}`);
        fetchStudents();
      } catch (error) {
        alert('Failed to delete student');
      }
    }
  };

  const updateStudent = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/students/${editingStudent._id}`, editingStudent);
      setEditingStudent(null);
      fetchStudents();
    } catch (error) {
      alert('Failed to update student');
    }
  };

  const calculateStats = () => {
    const total = students.length;
    const avgProgress = students.reduce((acc, s) => acc + (s.progress || 0), 0) / (total || 1);
    const struggling = students.filter(s => (s.progress || 0) < 40).length;
    const excelling = students.filter(s => (s.progress || 0) > 80).length;
    
    return { total, avgProgress: Math.round(avgProgress), struggling, excelling };
  };

  const stats = calculateStats();

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>👩‍🏫 Teacher Dashboard</h1>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{stats.total}</div>
          <div style={styles.statLabel}>Total Students</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{stats.avgProgress}%</div>
          <div style={styles.statLabel}>Average Progress</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statNumber, color: '#dc3545'}}>{stats.struggling}</div>
          <div style={styles.statLabel}>Need Help</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statNumber, color: '#28a745'}}>{stats.excelling}</div>
          <div style={styles.statLabel}>Excelling</div>
        </div>
      </div>

      {/* Add Student Form */}
      {!editingStudent && (
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Add New Student</h2>
          <form onSubmit={addStudent} style={styles.form}>
            <input
              type="text"
              placeholder="Student Name"
              value={newStudent.name}
              onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
              required
              style={styles.input}
            />
            <select
              value={newStudent.grade}
              onChange={(e) => setNewStudent({...newStudent, grade: parseInt(e.target.value)})}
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
              onChange={(e) => setNewStudent({...newStudent, age: parseInt(e.target.value)})}
              required
              style={styles.input}
            />
            <button type="submit" style={styles.addButton}>Add Student</button>
          </form>
        </div>
      )}

      {/* Edit Student Form */}
      {editingStudent && (
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Edit Student</h2>
          <form onSubmit={updateStudent} style={styles.form}>
            <input
              type="text"
              value={editingStudent.name}
              onChange={(e) => setEditingStudent({...editingStudent, name: e.target.value})}
              required
              style={styles.input}
            />
            <select
              value={editingStudent.grade}
              onChange={(e) => setEditingStudent({...editingStudent, grade: parseInt(e.target.value)})}
              style={styles.input}
            >
              {[1,2,3,4,5,6,7,8,9,10].map(g => (
                <option key={g} value={g}>Grade {g}</option>
              ))}
            </select>
            <input
              type="number"
              value={editingStudent.age}
              onChange={(e) => setEditingStudent({...editingStudent, age: parseInt(e.target.value)})}
              required
              style={styles.input}
            />
            <input
              type="number"
              placeholder="Progress %"
              value={editingStudent.progress || 0}
              onChange={(e) => setEditingStudent({...editingStudent, progress: parseInt(e.target.value)})}
              style={styles.input}
            />
            <div style={styles.buttonGroup}>
              <button type="submit" style={styles.updateButton}>Update</button>
              <button type="button" onClick={() => setEditingStudent(null)} style={styles.cancelButton}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Students List */}
      <div style={styles.listCard}>
        <h2 style={styles.listTitle}>Students List ({students.length})</h2>
        <div style={styles.studentGrid}>
          {students.map(student => (
            <div key={student._id} style={styles.studentCard}>
              <div style={styles.studentHeader}>
                <h3 style={styles.studentName}>{student.name}</h3>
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

              <div style={styles.actionButtons}>
                <button onClick={() => setEditingStudent(student)} style={styles.editButton}>
                  Edit
                </button>
                <button onClick={() => deleteStudent(student._id)} style={styles.deleteButton}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  },
  title: {
    fontSize: '2rem',
    marginBottom: '30px',
    color: '#333'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
    marginBottom: '30px'
  },
  statCard: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: '5px'
  },
  statLabel: {
    color: '#666',
    fontSize: '0.9rem'
  },
  formCard: {
    background: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '30px'
  },
  formTitle: {
    marginBottom: '20px',
    color: '#333'
  },
  form: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap'
  },
  input: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '1rem',
    flex: '1 1 200px'
  },
  addButton: {
    padding: '10px 30px',
    background: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1rem'
  },
  updateButton: {
    padding: '10px 30px',
    background: '#ffc107',
    color: '#333',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1rem'
  },
  cancelButton: {
    padding: '10px 30px',
    background: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1rem'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px'
  },
  listCard: {
    background: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  listTitle: {
    marginBottom: '20px',
    color: '#333'
  },
  studentGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px'
  },
  studentCard: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    border: '1px solid #e9ecef'
  },
  studentHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  studentName: {
    margin: 0,
    fontSize: '1.2rem'
  },
  gradeBadge: {
    background: '#667eea',
    color: 'white',
    padding: '3px 10px',
    borderRadius: '15px',
    fontSize: '0.8rem'
  },
  studentInfo: {
    color: '#666',
    marginBottom: '15px'
  },
  progressSection: {
    marginBottom: '15px'
  },
  progressLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    marginBottom: '5px'
  },
  progressBar: {
    height: '8px',
    background: '#e9ecef',
    borderRadius: '4px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea, #764ba2)',
    transition: 'width 0.3s'
  },
  actionButtons: {
    display: 'flex',
    gap: '10px'
  },
  editButton: {
    flex: 1,
    padding: '8px',
    background: '#ffc107',
    color: '#333',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  deleteButton: {
    flex: 1,
    padding: '8px',
    background: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '1.2rem'
  }
};

export default TeacherDashboard;