import React, { useState, useEffect } from 'react';
import api from '../services/api';

const StudentPortal = () => {
  const [user, setUser] = useState(null);
  const [activities, setActivities] = useState([]);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    loadActivities();
  }, []);

  const loadActivities = () => {
    // Sample activities based on grade level
    const sampleActivities = [
      { id: 1, subject: 'Math', title: 'Multiplication Practice', completed: false, points: 50 },
      { id: 2, subject: 'English', title: 'Reading Comprehension', completed: false, points: 40 },
      { id: 3, subject: 'Science', title: 'Plant Life Cycle', completed: false, points: 45 },
      { id: 4, subject: 'Social', title: 'Map Reading', completed: false, points: 35 },
    ];
    setActivities(sampleActivities);
  };

  const completeActivity = (id) => {
    setActivities(activities.map(act => 
      act.id === id ? {...act, completed: true} : act
    ));
    setCompleted([...completed, id]);
  };

  const getSubjectColor = (subject) => {
    const colors = {
      'Math': '#667eea',
      'English': '#48bb78',
      'Science': '#ecc94b',
      'Social': '#ed64a6'
    };
    return colors[subject] || '#718096';
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎒 Student Portal</h1>
      
      {user && (
        <div style={styles.welcomeCard}>
          <h2>Welcome, {user.name}! 👋</h2>
          <p>Grade Level: Based on your profile</p>
        </div>
      )}

      <div style={styles.statsCard}>
        <div style={styles.stat}>
          <span style={styles.statValue}>{activities.filter(a => a.completed).length}</span>
          <span style={styles.statLabel}>Completed</span>
        </div>
        <div style={styles.stat}>
          <span style={styles.statValue}>{activities.length}</span>
          <span style={styles.statLabel}>Total Activities</span>
        </div>
        <div style={styles.stat}>
          <span style={styles.statValue}>
            {activities.filter(a => a.completed).reduce((sum, a) => sum + a.points, 0)}
          </span>
          <span style={styles.statLabel}>Points Earned</span>
        </div>
      </div>

      <h2 style={styles.sectionTitle}>Today's Activities</h2>
      <div style={styles.activitiesGrid}>
        {activities.map(activity => (
          <div key={activity.id} style={styles.activityCard}>
            <div style={{
              ...styles.subjectBadge,
              backgroundColor: getSubjectColor(activity.subject)
            }}>
              {activity.subject}
            </div>
            <h3 style={styles.activityTitle}>{activity.title}</h3>
            <p style={styles.activityPoints}>⭐ {activity.points} points</p>
            <button 
              onClick={() => completeActivity(activity.id)}
              style={{
                ...styles.completeButton,
                backgroundColor: activity.completed ? '#48bb78' : '#667eea'
              }}
              disabled={activity.completed}
            >
              {activity.completed ? '✓ Completed' : 'Mark Complete'}
            </button>
          </div>
        ))}
      </div>

      {completed.length > 0 && (
        <div style={styles.achievementsCard}>
          <h3>🏆 Recent Achievements</h3>
          <div style={styles.badges}>
            <span style={styles.badge}>⭐ Quick Learner</span>
            <span style={styles.badge}>📚 Book Worm</span>
            {completed.length >= 2 && <span style={styles.badge}>🔥 Streak Starter</span>}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  title: {
    fontSize: '2rem',
    marginBottom: '30px'
  },
  welcomeCard: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '30px',
    borderRadius: '10px',
    marginBottom: '30px'
  },
  statsCard: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    marginBottom: '40px'
  },
  stat: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  statValue: {
    display: 'block',
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#667eea'
  },
  statLabel: {
    color: '#666',
    marginTop: '5px'
  },
  sectionTitle: {
    marginBottom: '20px'
  },
  activitiesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px'
  },
  activityCard: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  subjectBadge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '0.9rem',
    marginBottom: '10px'
  },
  activityTitle: {
    marginBottom: '10px'
  },
  activityPoints: {
    color: '#ecc94b',
    fontWeight: 'bold',
    marginBottom: '15px'
  },
  completeButton: {
    width: '100%',
    padding: '10px',
    border: 'none',
    borderRadius: '5px',
    color: 'white',
    cursor: 'pointer',
    transition: 'background 0.3s'
  },
  achievementsCard: {
    marginTop: '40px',
    padding: '20px',
    background: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  badges: {
    display: 'flex',
    gap: '10px',
    marginTop: '15px',
    flexWrap: 'wrap'
  },
  badge: {
    padding: '8px 15px',
    background: '#fef3c7',
    color: '#92400e',
    borderRadius: '20px',
    fontSize: '0.9rem'
  }
};

export default StudentPortal;