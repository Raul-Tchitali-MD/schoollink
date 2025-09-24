import React, { useState } from 'react'
import './AdminDashboard.css'
import Calendar from './Calendar'
import NotificationBell from './NotificationBell';

function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('overview')
  
  // Dados de exemplo
  const stats = {
    totalStudents: 450,
    totalTeachers: 25,
    totalClasses: 18,
    revenue: 125000
  }

  const recentPayments = [
    { id: 1, student: "Ana Silva", amount: 25000, date: "24/09/2024", status: "Pago" },
    { id: 2, student: "João Santos", amount: 25000, date: "23/09/2024", status: "Pago" },
    { id: 3, student: "Maria Costa", amount: 25000, date: "22/09/2024", status: "Pendente" }
  ]

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <h1>Painel Administrativo</h1>
        <NotificationBell />
        <button className="logout-btn" onClick={onLogout}>Sair</button>
      </header>
      
      <div className="dashboard-content">
        <div className="tabs">
          <button 
            className={activeTab === 'overview' ? 'active' : ''}
            onClick={() => setActiveTab('overview')}
          >
            Visão Geral
          </button>
          <button 
            className={activeTab === 'financial' ? 'active' : ''}
            onClick={() => setActiveTab('financial')}
          >
            Financeiro
          </button>
          <button 
            className={activeTab === 'management' ? 'active' : ''}
            onClick={() => setActiveTab('management')}
          >
            Gestão
          </button>
          <button 
            className={activeTab === 'calendar' ? 'active' : ''}
            onClick={() => setActiveTab('calendar')}
          >
            Calendário
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="overview-tab">
            <h2>Visão Geral da Escola</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total de Alunos</h3>
                <p className="stat-number">{stats.totalStudents}</p>
              </div>
              <div className="stat-card">
                <h3>Total de Professores</h3>
                <p className="stat-number">{stats.totalTeachers}</p>
              </div>
              <div className="stat-card">
                <h3>Turmas</h3>
                <p className="stat-number">{stats.totalClasses}</p>
              </div>
              <div className="stat-card">
                <h3>Receita Mensal</h3>
                <p className="stat-number">{stats.revenue.toLocaleString()} Kz</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'financial' && (
          <div className="financial-tab">
            <h2>Relatório Financeiro</h2>
            <div className="payment-list">
              <h3>Últimos Pagamentos</h3>
              <table>
                <thead>
                  <tr>
                    <th>Aluno</th>
                    <th>Valor</th>
                    <th>Data</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPayments.map(payment => (
                    <tr key={payment.id}>
                      <td>{payment.student}</td>
                      <td>{payment.amount.toLocaleString()} Kz</td>
                      <td>{payment.date}</td>
                      <td className={payment.status === 'Pago' ? 'status-paid' : 'status-pending'}>
                        {payment.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'management' && (
          <div className="management-tab">
            <h2>Gestão Escolar</h2>
            <div className="management-actions">
              <button className="management-btn">Gerir Professores</button>
              <button className="management-btn">Gerir Alunos</button>
              <button className="management-btn">Gerir Turmas</button>
              <button className="management-btn">Enviar Comunicado</button>
            </div>
          </div>
        )}

        {activeTab === 'calendar' && (
          <div className="calendar-tab">
            <Calendar />
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard