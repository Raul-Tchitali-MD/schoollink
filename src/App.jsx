import React, { useState, useEffect } from 'react';
import './App.css';
import TeacherDashboard from './TeacherDashboard';
import ParentDashboard from './ParentDashboard';
import AdminDashboard from './AdminDashboard';
import { firebaseConfig } from './firebase';

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [firebaseReady, setFirebaseReady] = useState(false)

  // Testar se Firebase está conectado
  useEffect(() => {
    if (window.firebase) {
      setFirebaseReady(true);
      console.log('Firebase conectado!');
    }
  }, []);

  const handleLogin = () => {
    if (!selectedRole) {
      alert('Selecione um perfil para entrar!')
      return
    }
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setEmail('')
    setPassword('')
    setSelectedRole('')
  }

  // Redirecionar para o dashboard correto
  if (isLoggedIn && selectedRole === 'admin') {
    return <AdminDashboard onLogout={handleLogout} />
  }
  if (isLoggedIn && selectedRole === 'teacher') {
    return <TeacherDashboard onLogout={handleLogout} />
  }
  if (isLoggedIn && selectedRole === 'parent') {
    return <ParentDashboard onLogout={handleLogout} />
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>SchoolLink</h1>
        <p>Sistema de Gestão Escolar</p>
        
        {/* Indicador de conexão Firebase */}
        <div style={{background: firebaseReady ? '#10b981' : '#ef4444', color: 'white', padding: '10px', borderRadius: '5px', marginBottom: '20px'}}>
          {firebaseReady ? '✅ Firebase Conectado' : '❌ Firebase Não Conectado'}
        </div>
        
        <div className="input-group">
          <input 
            placeholder="Email" 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        
        <div className="input-group">
          <input 
            placeholder="Password" 
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        
        <button className="login-btn" onClick={handleLogin}>
          Entrar
        </button>
        
        <div className="role-selector">
          <span>Entrar como:</span>
          <div>
            <button onClick={() => setSelectedRole('admin')}>Admin</button>
            <button onClick={() => setSelectedRole('teacher')}>Professor</button>
            <button onClick={() => setSelectedRole('parent')}>Pai</button>
          </div>
          {selectedRole && <p>Perfil selecionado: <strong>{selectedRole}</strong></p>}
        </div>
      </div>
    </div>
  )
}

export default App