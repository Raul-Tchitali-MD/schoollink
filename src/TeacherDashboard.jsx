import React, { useState } from 'react'
import './TeacherDashboard.css'

function TeacherDashboard({ onLogout }) {
  const [selectedClass, setSelectedClass] = useState(null)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [newGrade, setNewGrade] = useState('')
  
  // Dados de exemplo
  const classes = [
    { id: 1, name: "10ª A - Matemática", students: 25 },
    { id: 2, name: "11ª B - Física", students: 20 }
  ]
  
  const students = [
    { id: 1, name: "Ana Silva", grade: 17, attendance: "95%" },
    { id: 2, name: "João Santos", grade: 14, attendance: "85%" },
    { id: 3, name: "Maria Costa", grade: 19, attendance: "100%" }
  ]

  const handleAddGrade = () => {
    if (newGrade && selectedStudent) {
      alert(`Nota ${newGrade} lançada para ${selectedStudent.name}!`)
      setNewGrade('')
      setSelectedStudent(null)
    }
  }

  return (
    <div className="teacher-dashboard">
      <header className="dashboard-header">
        <h1>Painel do Professor</h1>
        <button className="logout-btn" onClick={onLogout}>Sair</button>
      </header>
      
      <div className="dashboard-content">
        <div className="welcome-section">
          <h2>Bem-vindo, Professor!</h2>
          <p>Aqui você gerencia suas turmas e alunos</p>
        </div>
        
        {!selectedClass ? (
          // Mostra lista de turmas
          <div className="classes-section">
            <h3>Suas Turmas</h3>
            {classes.map(classItem => (
              <div key={classItem.id} className="class-card">
                <h4>{classItem.name}</h4>
                <p>{classItem.students} alunos</p>
                <button onClick={() => setSelectedClass(classItem)}>
                  Ver Alunos
                </button>
              </div>
            ))}
          </div>
        ) : (
          // Mostra lista de alunos da turma selecionada
          <div className="students-section">
            <button onClick={() => setSelectedClass(null)} className="back-btn">
              ← Voltar para Turmas
            </button>
            <h3>Alunos da turma: {selectedClass.name}</h3>
            
            <table className="students-table">
              <thead>
                <tr>
                  <th>Nome do Aluno</th>
                  <th>Nota Média</th>
                  <th>Frequência</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.grade}</td>
                    <td>{student.attendance}</td>
                    <td>
                      <button 
                        className="action-btn" 
                        onClick={() => setSelectedStudent(student)}
                      >
                        Lançar Nota
                      </button>
                      <button className="action-btn">Registrar Frequência</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Popup para lançar nota */}
      {selectedStudent && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Lançar Nota para {selectedStudent.name}</h3>
            <input 
              type="number"
              placeholder="Nota (0-20)"
              value={newGrade}
              onChange={(e) => setNewGrade(e.target.value)}
              min="0"
              max="20"
            />
            <div className="modal-actions">
              <button onClick={handleAddGrade}>Confirmar</button>
              <button onClick={() => setSelectedStudent(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TeacherDashboard