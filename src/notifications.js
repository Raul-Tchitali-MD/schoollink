class NotificationService {
  constructor() {
    this.messaging = null;
    this.isSupported = 'Notification' in window;
    this.init();
  }

  async init() {
    if (!this.isSupported || !window.firebase) return;

    try {
      this.messaging = window.firebase.messaging();
      
      // Pedir permissão
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        console.log('Permissão para notificações concedida!');
        await this.getToken();
      }
    } catch (error) {
      console.log('Erro nas notificações:', error);
    }
  }

  async getToken() {
    try {
      const token = await this.messaging.getToken({
        vapidKey: "BAKEA6aVv...sua-chave-vapid-aqui"
      });
      console.log('Token FCM:', token);
      return token;
    } catch (error) {
      console.log('Erro ao obter token:', error);
    }
  }

  // Enviar notificação (para admin/professores)
  async sendNotification(to, title, body, data = {}) {
    // Simulação - depois integra com Firebase Functions
    console.log('Enviando notificação:', { to, title, body, data });
    
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body: body,
        icon: '/icon.png',
        data: data
      });
    }
  }

  // Ouvir notificações recebidas
  setupForegroundMessages() {
    if (!this.messaging) return;

    this.messaging.onMessage((payload) => {
      console.log('Notificação recebida:', payload);
      
      // Mostrar notificação mesmo com app aberto
      if (Notification.permission === 'granted') {
        new Notification(payload.notification.title, {
          body: payload.notification.body,
          icon: '/icon.png'
        });
      }
    });
  }
}

export default new NotificationService();