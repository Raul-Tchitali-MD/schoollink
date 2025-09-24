import React from 'react'
import './ParentDashboard.css'
import NotificationBell from './NotificationBell';

function ParentDashboard({ onLogout }) {
  // Dados de exemplo
  const children = [
    { id: 1, name: "Ana Silva", class: "10ª A - Matemática", grade: 17, attendance: "95%", fees: "Pago" },
    { id: 2, name: "Pedro Silva", class: "8ª B - Português", grade: 15, attendance: "90%", fees: "Pendente" }
  ]

  return (
    <div className="parent-dashboard">
      <header className="dashboard-header">
        <h1>Painel dos Pais</h1>
        <NotificationBell />
        <button className="logout-btn" onClick={onLogout}>Sair</button>
      </header>
      
      <div className="dashboard-content">
        <div className="welcome-section">
          <h2>Bem-vindo, Encarregado de Educação!</h2>
          <p>Acompanhe o desempenho dos seus educandos</p>
        </div>
        
        <div className="children-section">
          <h3>Seus Educandos</h3>
          {children.map(child => (
            <div key={child.id} className="child-card">
              <div className="child-info">
                <h4>{child.name}</h4>
                <p>Turma: {child.class}</p>
                <div className="stats">
                  <span>Nota Média: <strong>{child.grade}</strong></span>
                  <span>Frequência: <strong>{child.attendance}</strong></span>
                  <span>Propina: <strong className={child.fees === "Pago" ? "paid" : "pending"}>{child.fees}</strong></span>
                </div>
              </div>
              <div className="child-actions">
                <button className="primary-btn">Ver Desempenho</button>
                {child.fees === "Pendente" && (
                  <button className="pay-btn">Pagar Propina</button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="notifications-section">
          <h3>Notificações Recentes</h3>
          <div className="notification">
            <p><strong>Falta registrada:</strong> Ana Silva faltou à aula de Matemática hoje</p>
            <span>15:30 • 24/09/2024</span>
          </div>
          <div className="notification">
            <p><strong>Nova nota:</strong> Pedro Silva: 16 pontos em História</p>
            <span>14:20 • 23/09/2024</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ParentDashboard