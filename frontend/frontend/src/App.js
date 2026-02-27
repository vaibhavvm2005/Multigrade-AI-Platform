import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentPortal from './pages/StudentPortal';
import Login from './pages/Login';
import api from './services/api';

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...');

  useEffect(() => {
    api.get('/health')
      .then(() => setBackendStatus('✅ Connected'))
      .catch(() => setBackendStatus('❌ Not Connected'));
  }, []);

  return (
    <Router>
      <div>
        <nav style={styles.navbar}>
          <div style={styles.logo}>📚 Multi-Grade AI</div>
          <div style={styles.navLinks}>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/teacher" style={styles.link}>Teacher</Link>
            <Link to="/student" style={styles.link}>Student</Link>
            <Link to="/login" style={styles.link}>Login</Link>
          </div>
          <div style={styles.status}>{backendStatus}</div>
        </nav>

        <div style={styles.container}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/teacher" element={<TeacherDashboard />} />
            <Route path="/student" element={<StudentPortal />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

const styles = {
  navbar: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: 'white'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold'
  },
  navLinks: {
    display: 'flex',
    gap: '2rem'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1rem'
  },
  status: {
    fontSize: '0.9rem',
    background: 'rgba(255,255,255,0.2)',
    padding: '0.3rem 1rem',
    borderRadius: '20px'
  },
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  }
};

export default App;