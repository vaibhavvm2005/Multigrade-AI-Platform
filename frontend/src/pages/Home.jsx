import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Multi-Grade AI Teaching Assistant</h1>
        <p style={styles.subtitle}>
          Empowering teachers in underserved regions to manage multiple grades effectively
        </p>
        <div style={styles.buttons}>
          <Link to="/teacher" style={styles.primaryBtn}>I'm a Teacher</Link>
          <Link to="/student" style={styles.secondaryBtn}>I'm a Student</Link>
        </div>
      </div>

      <div style={styles.features}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.featureGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>👩‍🏫</div>
            <h3>Multi-Grade Management</h3>
            <p>Handle multiple grades simultaneously with AI assistance</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🎯</div>
            <h3>Personalized Learning</h3>
            <p>Each student gets content based on their level</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📊</div>
            <h3>Progress Tracking</h3>
            <p>Real-time tracking of every student's progress</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  hero: {
    textAlign: 'center',
    padding: '60px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '10px',
    color: 'white',
    marginBottom: '40px'
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '20px'
  },
  subtitle: {
    fontSize: '1.2rem',
    marginBottom: '30px',
    opacity: 0.95
  },
  buttons: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center'
  },
  primaryBtn: {
    background: 'white',
    color: '#667eea',
    padding: '12px 30px',
    borderRadius: '5px',
    textDecoration: 'none',
    fontWeight: 'bold'
  },
  secondaryBtn: {
    background: 'transparent',
    color: 'white',
    padding: '12px 30px',
    borderRadius: '5px',
    textDecoration: 'none',
    fontWeight: 'bold',
    border: '2px solid white'
  },
  features: {
    padding: '20px'
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: '2rem',
    marginBottom: '30px'
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px'
  },
  featureCard: {
    background: 'white',
    padding: '30px',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  featureIcon: {
    fontSize: '3rem',
    marginBottom: '15px'
  }
};

export default Home;