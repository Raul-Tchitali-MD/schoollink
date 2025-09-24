import React, { useState } from 'react';
import './Calendar.css';

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('month'); // month, week, day
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Dados de exemplo - depois vem do Firebase
  const events = [
    {
      id: 1,
      title: "Prova de Matemática",
      type: "exam",
      date: new Date(2024, 8, 30), // 30/09/2024
      class: "10ª A",
      description: "Matéria: Álgebra Linear"
    },
    {
      id: 2,
      title: "Férias Escolares",
      type: "holiday",
      date: new Date(2024, 9, 15), // 15/10/2024
      endDate: new Date(2024, 9, 30),
      description: "Férias de Outubro"
    },
    {
      id: 3,
      title: "Reunião de Pais",
      type: "meeting",
      date: new Date(2024, 8, 25), // 25/09/2024
      time: "18:00",
      description: "Reunião trimestral"
    },
    {
      id: 4,
      title: "Actividade Cultural",
      type: "activity",
      date: new Date(2024, 8, 28), // 28/09/2024
      description: "Festival de Música"
    }
  ];

  const getEventsForDate = (date) => {
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const renderMonthView = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    const startDay = firstDay.getDay(); // 0 = Domingo
    
    const days = [];
    
    // Dias do mês anterior
    for (let i = 0; i < startDay; i++) {
      days.push(null);
    }
    
    // Dias do mês atual
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push(date);
    }
    
    return (
      <div className="month-view">
        <div className="calendar-grid">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
            <div key={day} className="calendar-header">{day}</div>
          ))}
          
          {days.map((date, index) => (
            <div key={index} className={`calendar-day ${date ? '' : 'empty'}`}>
              {date && (
                <>
                  <div className="day-number">{date.getDate()}</div>
                  <div className="day-events">
                    {getEventsForDate(date).map(event => (
                      <div 
                        key={event.id} 
                        className={`event-dot ${event.type}`}
                        title={event.title}
                        onClick={() => setSelectedEvent(event)}
                      >
                        ●
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderEventModal = () => {
    if (!selectedEvent) return null;
    
    return (
      <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <h3>{selectedEvent.title}</h3>
          <p><strong>Tipo:</strong> {
            selectedEvent.type === 'exam' ? 'Prova' :
            selectedEvent.type === 'holiday' ? 'Férias' :
            selectedEvent.type === 'meeting' ? 'Reunião' : 'Actividade'
          }</p>
          <p><strong>Data:</strong> {selectedEvent.date.toLocaleDateString('pt-AO')}</p>
          {selectedEvent.time && <p><strong>Hora:</strong> {selectedEvent.time}</p>}
          {selectedEvent.class && <p><strong>Turma:</strong> {selectedEvent.class}</p>}
          <p><strong>Descrição:</strong> {selectedEvent.description}</p>
          <button onClick={() => setSelectedEvent(null)}>Fechar</button>
        </div>
      </div>
    );
  };

  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  return (
    <div className="calendar">
      <div className="calendar-header">
        <h2>Calendário Escolar</h2>
        <div className="calendar-controls">
          <button onClick={() => navigateMonth(-1)}>‹ Mês Anterior</button>
          <span className="current-month">
            {currentDate.toLocaleDateString('pt-AO', { month: 'long', year: 'numeric' })}
          </span>
          <button onClick={() => navigateMonth(1)}>Próximo Mês ›</button>
        </div>
        
        <div className="view-selector">
          <button 
            className={view === 'month' ? 'active' : ''}
            onClick={() => setView('month')}
          >
            Mês
          </button>
          <button 
            className={view === 'week' ? 'active' : ''}
            onClick={() => setView('week')}
          >
            Semana
          </button>
        </div>
      </div>

      <div className="calendar-view">
        {view === 'month' && renderMonthView()}
        {view === 'week' && <div>Visualização Semanal (em desenvolvimento)</div>}
      </div>

      <div className="event-legend">
        <h4>Legenda:</h4>
        <div className="legend-items">
          <span className="legend exam">● Prova</span>
          <span className="legend holiday">● Férias</span>
          <span className="legend meeting">● Reunião</span>
          <span className="legend activity">● Actividade</span>
        </div>
      </div>

      {renderEventModal()}
    </div>
  );
}

export default Calendar;