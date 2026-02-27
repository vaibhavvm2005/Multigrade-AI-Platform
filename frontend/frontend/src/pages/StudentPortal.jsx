import React, { useState } from 'react';

const StudentPortal = () => {
  const [selectedStudent, setSelectedStudent] = useState('1');

  const students = {
    1: { name: 'Alex', grade: 3, age: 8, progress: 75 },
    2: { name: 'Sarah', grade: 4, age: 9, progress: 60 },
    3: { name: 'Michael', grade: 5, age: 10, progress: 90 }
  };

  const student = students[selectedStudent];

  return (
    <div>
      <h1 style={styles.title}>🎒 Student Learning Portal</h1>

      <div style={styles.selectorCard}>
        <label htmlFor="student" style={styles.label}>Choose Student: </label>
        <select
          id="student"
          value={selectedStudent}
          onChange={(e) => setSelectedStudent(e.target.value)}
          style={styles.select}
        >
          <option value="1">Alex (Grade 3)</option>
          <option value="2">Sarah (Grade 4)</option>
          <option value="3">Michael (Grade 5)</option>
        </select>
      </div>

      <div style={styles.profileCard}>
        <div style={styles.profileHeader}>
          <div style={styles.avatar}>{student.name[0]}</div>
          <div>
            <h2>{student.name}</h2>
            <p>Grade {student.grade} • Age {student.age}</p>
          </div>
        </div>

        <div style={styles.progressSection}>
          <h3>Overall Progress</h3>
          <div style={styles.progressBar}>
            <div style={{...styles.progressFill, width: `${student.progress}%`}} />
          </div>
          <p style={styles.progressText}>{student.progress}% Complete</p>
        </div>

        <div style={styles.activitiesSection}>
          <h3>Today's Activities</h3>
          <div style={styles.activityGrid}>
            <div style={styles.activityCard}>
              <span style={styles.activityIcon}>🧮</span>
              <h4>Math Game</h4>
              <p>Multiplication practice</p>
              <button style={styles.startBtn}>Start</button>
            </div>
            <div style={styles.activityCard}>
              <span style={styles.activityIcon}>📖</span>
              <h4>Reading Time</h4>
              <p>Story comprehension</p>
              <button style={styles.startBtn}>Start</button>
            </div>
            <div style={styles.activityCard}>
              <span style={styles.activityIcon}>🔬</span>
              <h4>Science Lab</h4>
              <p>Virtual experiment</p>
              <button style={styles.startBtn}>Start</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  title: {
    marginBottom: '2rem'
  },
  selectorCard: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '2rem'
  },
  label: {
    marginRight: '1rem',
    fontWeight: 'bold'
  },
  select: {
    padding: '0.5rem',
    borderRadius: '5px',
    border: '1px solid #ddd',
    fontSize: '1rem'
  },
  profileCard: {
    background: 'white',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
    marginBottom: '2rem'
  },
  avatar: {
    width: '80px',
    height: '80px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '2rem',
    fontWeight: 'bold'
  },
  progressSection: {
    marginBottom: '2rem'
  },
  progressBar: {
    height: '10px',
    background: '#e9ecef',
    borderRadius: '5px',
    overflow: 'hidden',
    margin: '1rem 0'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea, #764ba2)',
    transition: 'width 0.3s'
  },
  progressText: {
    textAlign: 'center',
    color: '#666'
  },
  activitiesSection: {
    marginTop: '2rem'
  },
  activityGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginTop: '1.5rem'
  },
  activityCard: {
    background: '#f8f9fa',
    padding: '1.5rem',
    borderRadius: '10px',
    textAlign: 'center',
    border: '1px solid #e9ecef'
  },
  activityIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
    display: 'block'
  },
  startBtn: {
    background: '#667eea',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1.5rem',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '1rem'
  }
};

export default StudentPortal;