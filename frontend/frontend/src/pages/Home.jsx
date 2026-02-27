import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <div style={styles.hero}>
        <h1 style={styles.title}>Multi-Grade AI Teaching Assistant</h1>
        <p style={styles.subtitle}>
          Empowering teachers in underserved regions to manage multiple grades effectively
        </p>
        <div style={styles.cta}>
          <Link to="/teacher" className="btn btn-primary" style={styles.ctaBtn}>
            I'm a Teacher
          </Link>
          <Link to="/student" className="btn" style={styles.ctaBtnSecondary}>
            I'm a Student
          </Link>
        </div>
      </div>

      <div style={styles.features}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.featureGrid}>
          <FeatureCard
            icon="👩‍🏫"
            title="Multi-Grade Management"
            description="Handle grades 1-5 simultaneously with AI assistance"
          />
          <FeatureCard
            icon="🎯"
            title="Personalized Learning"
            description="Each student gets content based on their level"
          />
          <FeatureCard
            icon="📊"
            title="Progress Tracking"
            description="Real-time tracking of every student's progress"
          />
          <FeatureCard
            icon="📶"
            title="Works Offline"
            description="Perfect for low-resource environments"
          />
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div style={styles.featureCard}>
    <div style={styles.featureIcon}>{icon}</div>
    <h3 style={styles.featureTitle}>{title}</h3>
    <p style={styles.featureDesc}>{description}</p>
  </div>
);

const styles = {
  hero: {
    textAlign: 'center',
    padding: '4rem 2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    borderRadius: '10px',
    marginBottom: '3rem'
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '1rem'
  },
  subtitle: {
    fontSize: '1.2rem',
    marginBottom: '2rem',
    opacity: 0.95
  },
  cta: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center'
  },
  ctaBtn: {
    fontSize: '1.1rem',
    padding: '1rem 2rem'
  },
  ctaBtnSecondary: {
    background: 'white',
    color: '#667eea',
    padding: '1rem 2rem',
    fontSize: '1.1rem'
  },
  features: {
    padding: '2rem'
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: '2rem',
    marginBottom: '2rem'
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem'
  },
  featureCard: {
    background: 'white',
    padding: '2rem',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  featureIcon: {
    fontSize: '3rem',
    marginBottom: '1rem'
  },
  featureTitle: {
    marginBottom: '0.5rem'
  },
  featureDesc: {
    color: '#666'
  }
};

export default Home;