// TechSupport Pro - Notifications Module

const NOTIFICATION_TEMPLATES = [
  'Novo chamado TK-4040 aberto por Ricardo Mendes',
  'Alerta NOC: Oscilação no link de contingência da Filial Sul',
  'Servidor SRV-03 normalizou o consumo de memória',
  'Backup de logs do ERP concluído com sucesso',
  'Técnico Fabiano Costa atribuiu-se ao chamado TK-4027',
  'SLA do chamado TK-4032 expira em 1 hora',
  'Alerta NOC: Alta taxa de erros no API Gateway'
];

const notificationsManager = {
  init() {
    // Inicia simulação periódica de novas notificações
    this.startSimulation();
  },

  getNotifications() {
    return window.AppStorage.getNotifications();
  },

  add(text) {
    window.AppStorage.addNotification({
      text: text,
      time: 'Agora'
    });
    // Dispara evento global para notificar a UI de que há novas notificações
    window.dispatchEvent(new CustomEvent('techsupport:notifications-updated'));
  },

  markAsRead() {
    window.AppStorage.markNotificationsAsRead();
    window.dispatchEvent(new CustomEvent('techsupport:notifications-updated'));
  },

  startSimulation() {
    // A cada 45 segundos, simula a geração de um evento NOC ou chamado novo
    setInterval(() => {
      const randomText = NOTIFICATION_TEMPLATES[Math.floor(Math.random() * NOTIFICATION_TEMPLATES.length)];
      this.add(randomText);
      
      // Adiciona também um log simulado se estiver na página NOC
      if (randomText.includes('NOC') || randomText.includes('Servidor')) {
        const time = new Date().toLocaleTimeString('pt-BR');
        const isError = randomText.toLowerCase().includes('alta') || randomText.toLowerCase().includes('oscilação');
        window.AppStorage.addNocLog({
          timestamp: time,
          source: randomText.includes('SRV-03') ? 'SRV-03' : 'Gateway-NOC',
          message: randomText,
          type: isError ? 'error' : 'warning'
        });
        window.dispatchEvent(new CustomEvent('techsupport:noc-logs-updated'));
      }
    }, 45000); // 45s para simulação não ser excessivamente poluente, mas perceptível se o usuário interagir
  }
};

// Inicializa o manager
notificationsManager.init();

// Exporta globalmente
window.NotificationsManager = notificationsManager;
