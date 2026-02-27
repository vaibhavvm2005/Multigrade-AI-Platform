import React, { useState, useEffect } from 'react';
import api from '../services/api';

const TestConnection = () => {
  const [backendStatus, setBackendStatus] = useState('Checking...');
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState({ name: '', grade: 5, age: 10 });

  // Check backend health
  useEffect(() => {
    checkBackend();
    fetchStudents();
  }, []);

  const checkBackend = async () => {
    try {
      const response = await api.get('/health');
      setBackendStatus('✅ Connected');
      console.log('Backend health:', response.data);
    } catch (error) {
      setBackendStatus('❌ Not Connected');
      console.error('Backend connection failed:', error.message);
    }
  };

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const response = await api.get('/students');
      setStudents(response.data);
      console.log('Students fetched:', response.data);
    } catch (error) {
      console.error('Error fetching students:', error.message);
    }
  };

  // Add new student
  const addStudent = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/students', newStudent);
      console.log('Student added:', response.data);
      setNewStudent({ name: '', grade: 5, age: 10 });
      fetchStudents(); // Refresh list
    } catch (error) {
      console.error('Error adding student:', error.message);
      alert('Failed to add student. Is backend running?');
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    try {
      await api.delete(`/students/${id}`);
      console.log('Student deleted:', id);
      fetchStudents(); // Refresh list
    } catch (error) {
      console.error('Error deleting student:', error.message);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🔌 Backend Connection Test</h1>
      
      {/* Status Card */}
      <div style={{
        padding: '20px',
        background: backendStatus.includes('✅') ? '#d4edda' : '#f8d7da',
        color: backendStatus.includes('✅') ? '#155724' : '#721c24',
        borderRadius: '5px',
        marginBottom: '20px'
      }}>
        <h3>Backend Status: {backendStatus}</h3>
        <p>API URL: http://localhost:5000/api</p>
      </div>

      {/* Add Student Form */}
      <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '5px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <h2>Add Test Student</h2>
        <form onSubmit={addStudent} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Name"
            value={newStudent.name}
            onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
            required
            style={{ padding: '8px', flex: 1 }}
          />
          <select
            value={newStudent.grade}
            onChange={(e) => setNewStudent({...newStudent, grade: parseInt(e.target.value)})}
            style={{ padding: '8px' }}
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
            style={{ padding: '8px', width: '80px' }}
          />
          <button type="submit" style={{
            padding: '8px 20px',
            background: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}>
            Add Student
          </button>
        </form>
      </div>

      {/* Students List */}
      <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '5px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2>Students from Database ({students.length})</h2>
        {students.length === 0 ? (
          <p style={{ color: '#666' }}>No students yet. Add one above!</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {students.map(student => (
              <li key={student._id} style={{
                padding: '10px',
                borderBottom: '1px solid #ddd',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>
                  <strong>{student.name}</strong> - Grade {student.grade}, Age {student.age}
                  {student.progress ? ` (Progress: ${student.progress}%)` : ''}
                </span>
                <button
                  onClick={() => deleteStudent(student._id)}
                  style={{
                    background: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '5px 10px',
                    borderRadius: '3px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Debug Info */}
      <div style={{
        marginTop: '20px',
        padding: '10px',
        background: '#f8f9fa',
        borderRadius: '5px',
        fontSize: '12px'
      }}>
        <h4>Debug Info:</h4>
        <p>Backend URL: http://localhost:5000</p>
        <p>API URL: http://localhost:5000/api</p>
        <p>Frontend URL: http://localhost:3000</p>
        <p>Students count: {students.length}</p>
      </div>
    </div>
  );
};

export default TestConnection;