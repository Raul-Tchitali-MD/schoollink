import React, { useState, useEffect } from 'react';
import './NotificationBell.css';
import notificationService from './notifications';

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [showPanel, setShowPanel] = useState(false);
  const [permission, setPermission] = useState(Notification.permission);

  // Notificações de exemplo
  const sampleNotifications = [
    {
      id: 1,
      title: "Falta registrada",
      message: "João Silva faltou à aula de Matemática",
      time: "15:30",
      date: "24/09/2024",
      type: "attendance",
      read: false
    },
    {
      id: 2,
      title: "Nova nota",
      message: "Maria Santos: 17 pontos em História",
      time: "14:20", 
      date: "23/09/2024",
      type: "grade",
      read: false
    },
    {
      id: 3,
      title: "Comunicado",
      message: "Reunião de pais na sexta-feira",
      time: "09:15",
      date: "22/09/2024",
      type: "announcement",
      read: true
    }
  ];

  useEffect(() => {
    setNotifications(sampleNotifications);
    notificationService.setupForegroundMessages();
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const requestPermission = async () => {
    const result = await Notification.requestPermission();
    setPermission(result);
    if (result === 'granted') {
      notificationService.init();
    }
  };

  return (
    <div className="notification-bell">
      <button 
        className="bell-button"
        onClick={() => setShowPanel(!showPanel)}
      >
        🔔
        {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
      </button>

      {showPanel && (
        <div className="notification-panel">
          <div className="panel-header">
            <h3>Notificações</h3>
            {permission !== 'granted' && (
              <button className="enable-btn" onClick={requestPermission}>
                Ativar Notificações
              </button>
            )}
          </div>

          <div className="notifications-list">
            {notifications.map(notification => (
              <div 
                key={notification.id} 
                className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                onClick={() => markAsRead(notification.id)}
              >
                <div className="notification-icon">
                  {notification.type === 'attendance' && '⏰'}
                  {notification.type === 'grade' && '📝'}
                  {notification.type === 'announcement' && '📢'}
                </div>
                <div className="notification-content">
                  <strong>{notification.title}</strong>
                  <p>{notification.message}</p>
                  <span className="notification-time">
                    {notification.time} • {notification.date}
                  </span>
                </div>
                {!notification.read && <div className="unread-dot"></div>}
              </div>
            ))}
          </div>

          {notifications.length === 0 && (
            <div className="empty-state">
              <p>Nenhuma notificação</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;