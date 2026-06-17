// TechSupport Pro - LocalStorage Database Module

const STORAGE_KEYS = {
  TICKETS: 'techsupport_tickets',
  COMMENTS: 'techsupport_comments',
  THEME: 'techsupport_theme',
  NOC_STATUS: 'techsupport_noc_status',
  NOC_LOGS: 'techsupport_noc_logs',
  NOTIFICATIONS: 'techsupport_notifications'
};

// Dados Padrão Iniciais
const DEFAULT_TICKETS = [
  {
    id: 'TK-4029',
    assunto: 'Instabilidade no link de fibra óptica',
    solicitante: 'Carlos Silva',
    email: 'carlos.silva@empresa.com',
    departamento: 'Infraestrutura',
    categoria: 'Rede',
    prioridade: 'Alta',
    status: 'Em andamento',
    data: '15/01/2025',
    responsavel: 'T. Chico',
    descricao: 'Desde as 08:30 de hoje, a filial Sul está reportando quedas intermitentes no link de fibra principal. O tráfego de VOIP e o acesso ao ERP estão sendo severamente impactados, operando atualmente em 10% da capacidade via link de contingência rádio. Foi realizado o reset físico da ONU, porém o sinal de potência óptica está oscilando entre -27dBm e -32dBm. Suspeita-se de macrocurvatura ou rompimento parcial em poste externo.',
    localizacao: 'Bloco B - Filial Sul (Curitiba)',
    slaRestante: '00:14:22',
    slaCompliance: 78
  },
  {
    id: 'TK-4032',
    assunto: 'Instabilidade de VPN no setor de finanças',
    solicitante: 'Ana Silveira',
    email: 'ana.silveira@empresa.com',
    departamento: 'Financeiro',
    categoria: 'Acesso',
    prioridade: 'Média',
    status: 'Em andamento',
    data: '16/01/2025',
    responsavel: 'Fabiano Costa',
    descricao: 'Colaboradores do financeiro não conseguem logar no ERP remotamente utilizando a VPN principal. Fica travando na autenticação MFA.',
    localizacao: 'Remoto - VPN',
    slaRestante: '02:45:10',
    slaCompliance: 92
  },
  {
    id: 'TK-4035',
    assunto: 'Upgrade de Memória no Servidor DB-02',
    solicitante: 'Ricardo Mendes',
    email: 'ricardo.mendes@empresa.com',
    departamento: 'Tecnologia',
    categoria: 'Hardware',
    prioridade: 'Média',
    status: 'Pendente',
    data: '16/01/2025',
    responsavel: 'T. Chico',
    descricao: 'Agendar a instalação física de 64GB de memória RAM adicionais no servidor de banco de dados SRV-DB-02 no datacenter de SP.',
    localizacao: 'Datacenter SP',
    slaRestante: '18:10:00',
    slaCompliance: 85
  },
  {
    id: 'TK-4038',
    assunto: 'Bloqueio de Acesso Suspeito - IP Externo',
    solicitante: 'Firewall Monitor',
    email: 'noc@empresa.com',
    departamento: 'Segurança',
    categoria: 'Segurança',
    prioridade: 'Crítica',
    status: 'Resolvido',
    data: '16/01/2025',
    responsavel: 'Fabiano Costa',
    descricao: 'Identificadas tentativas múltiplas de força bruta no painel de administração externa a partir do IP 185.220.101.5. IP bloqueado permanentemente na borda.',
    localizacao: 'Link de Internet Borda',
    slaRestante: 'Concluído',
    slaCompliance: 100
  },
  {
    id: 'TK-4028',
    assunto: 'Troca de lâmpadas LED - Corredor 4',
    solicitante: 'Mariana Cruz',
    email: 'mariana.cruz@empresa.com',
    departamento: 'Facilities',
    categoria: 'Hardware',
    prioridade: 'Baixa',
    status: 'Pendente',
    data: '14/01/2025',
    responsavel: 'T. Chico',
    descricao: 'Duas lâmpadas de LED estão piscando intermitentemente no corredor central do bloco 4, atrapalhando o escritório.',
    localizacao: 'Corredor Bloco 4',
    slaRestante: '36:00:00',
    slaCompliance: 90
  },
  {
    id: 'TK-4027',
    assunto: 'Infiltração na sala de reuniões 2',
    solicitante: 'Roberto Dias',
    email: 'roberto.dias@empresa.com',
    departamento: 'Facilities',
    categoria: 'Hardware',
    prioridade: 'Alta',
    status: 'Em andamento',
    data: '14/01/2025',
    responsavel: 'Fabiano Costa',
    status: 'Em andamento',
    descricao: 'Mancha úmida no teto de gesso da sala de reuniões 2, com goteiras ativas após as últimas chuvas.',
    localizacao: 'Sala Reuniões 2',
    slaRestante: '05:30:00',
    slaCompliance: 70
  },
  {
    id: 'TK-4026',
    assunto: 'Câmera 04 (Garagem) sem imagem',
    solicitante: 'Portaria',
    email: 'seguranca@empresa.com',
    departamento: 'Segurança',
    categoria: 'Segurança',
    prioridade: 'Média',
    status: 'Em andamento',
    data: '13/01/2025',
    responsavel: 'T. Chico',
    descricao: 'O monitor da guarita mostra tela preta para a câmera 04 localizada na rampa de acesso do subsolo.',
    localizacao: 'Subsolo Garagem',
    slaRestante: '08:15:00',
    slaCompliance: 94
  },
  {
    id: 'TK-4025',
    assunto: 'Configuração de ramal VoIP',
    solicitante: 'Julia Costa',
    email: 'julia.costa@empresa.com',
    departamento: 'Comercial',
    categoria: 'Rede',
    prioridade: 'Baixa',
    status: 'Resolvido',
    data: '12/01/2025',
    responsavel: 'Fabiano Costa',
    descricao: 'Necessário configurar o ramal 4052 no novo telefone IP do setor comercial.',
    localizacao: 'Sala Comercial',
    slaRestante: 'Concluído',
    slaCompliance: 100
  }
];

const DEFAULT_COMMENTS = {
  'TK-4029': [
    {
      author: 'Rodrigo Silva (Você)',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSKDIZNm_SC4WKeC8rdDk0QtIOsEfacSNJebL9eNNngaqkoGTag2iO_i-FguZaIf5ufhTQqZb07b2f28b_PCvE5Ozo0kFYCifDK55oPvK448G_0XzsVMuzr3Rk__m-JN8mZogVxMqJ2YuMIxF7y_AWf2yPJDORscqUF4EmMS5Jh3VVRvp9J8TRnpgvD4tlkPtNwiUv-7BDXkf8U3rsI3pX51wEmog_eYeQtC8N4r4LGJCz7WWSn84cVDVsoxputIhxCuEnYPNJUFw',
      time: 'Há 10 min',
      content: 'Chamado escalado para o provedor de backbone. Protocolo aberto junto à Operadora: #77281920. Aguardando retorno da equipe de campo.'
    },
    {
      author: 'Monitoramento Automático',
      avatar: '',
      isSystem: true,
      time: 'Há 45 min',
      content: 'Alerta: A latência excedeu 200ms por mais de 5 minutos consecutivos no gateway 10.0.4.1.'
    }
  ]
};

const DEFAULT_NOC_STATUS = {
  servers: [
    { name: 'SRV-01 (API Gateway)', status: 'Online', ip: '10.0.0.10', load: '32%', alert: 'Normal' },
    { name: 'SRV-02 (Banco de Dados)', status: 'Online', ip: '10.0.0.12', load: '68%', alert: 'Normal' },
    { name: 'SRV-03 (Web Server)', status: 'Warning', ip: '10.0.0.14', load: '89%', alert: 'Memória Alta' },
    { name: 'SRV-04 (Backup Server)', status: 'Offline', ip: '10.0.0.20', load: '0%', alert: 'Sem Resposta' }
  ],
  services: [
    { name: 'API Gateway', status: 'Verde' },
    { name: 'Banco de Dados', status: 'Verde' },
    { name: 'VPN Corporativa', status: 'Amarelo' },
    { name: 'Serviço de Backup', status: 'Vermelho' },
    { name: 'Monitoramento (Zabbix)', status: 'Verde' }
  ],
  regions: [
    { name: 'Datacenter SP', status: 'Online' },
    { name: 'Datacenter RJ', status: 'Warning' },
    { name: 'Cloud Azure', status: 'Online' },
    { name: 'Cloud AWS', status: 'Online' }
  ]
};

const DEFAULT_NOC_LOGS = [
  { timestamp: '23:14:02', source: 'SRV-03', message: 'Uso de CPU excedeu limiar de 85% no servidor web.', type: 'warning' },
  { timestamp: '23:10:00', source: 'Syslog-Firewall', message: 'Bloqueio de varredura de portas a partir do IP 185.220.101.5.', type: 'info' },
  { timestamp: '23:05:47', source: 'SRV-04', message: 'Falha de ping persistente no link secundário.', type: 'error' },
  { timestamp: '22:58:12', source: 'Backup-Daemon', message: 'Backup diário iniciado com sucesso para volume Vol_Data_01.', type: 'info' },
  { timestamp: '22:45:00', source: 'Gateway-VPN', message: 'Latência do túnel VPN SP-RJ acima de 150ms.', type: 'warning' }
];

const DEFAULT_NOTIFICATIONS = [
  { id: 1, text: 'Novo chamado TK-4035 atribuído a você', time: 'Há 5 min', read: false },
  { id: 2, text: 'SLA do chamado TK-4029 próximo do vencimento', time: 'Há 12 min', read: false },
  { id: 3, text: 'Alerta NOC: Servidor SRV-04 Offline', time: 'Há 1 hora', read: false },
  { id: 4, text: 'Backup diário concluído com sucesso', time: 'Há 3 horas', read: true }
];

// Helper Functions
function initDatabase() {
  if (!localStorage.getItem(STORAGE_KEYS.TICKETS)) {
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(DEFAULT_TICKETS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.COMMENTS)) {
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(DEFAULT_COMMENTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.NOC_STATUS)) {
    localStorage.setItem(STORAGE_KEYS.NOC_STATUS, JSON.stringify(DEFAULT_NOC_STATUS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.NOC_LOGS)) {
    localStorage.setItem(STORAGE_KEYS.NOC_LOGS, JSON.stringify(DEFAULT_NOC_LOGS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
  }
}

// Inicia banco de dados
initDatabase();

const storage = {
  // Tickets
  getTickets() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TICKETS)) || [];
  },
  
  saveTicket(ticket) {
    const tickets = this.getTickets();
    tickets.unshift(ticket); // adiciona no topo
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  },
  
  updateTicket(updatedTicket) {
    let tickets = this.getTickets();
    tickets = tickets.map(t => t.id === updatedTicket.id ? updatedTicket : t);
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  },
  
  getTicketById(id) {
    const tickets = this.getTickets();
    return tickets.find(t => t.id === id);
  },
  
  // Comments
  getComments(ticketId) {
    const commentsMap = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMMENTS)) || {};
    return commentsMap[ticketId] || [];
  },
  
  addComment(ticketId, comment) {
    const commentsMap = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMMENTS)) || {};
    if (!commentsMap[ticketId]) {
      commentsMap[ticketId] = [];
    }
    commentsMap[ticketId].push(comment);
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(commentsMap));
  },

  // NOC Status
  getNocStatus() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOC_STATUS)) || DEFAULT_NOC_STATUS;
  },

  updateNocStatus(newStatus) {
    localStorage.setItem(STORAGE_KEYS.NOC_STATUS, JSON.stringify(newStatus));
  },

  // NOC Logs
  getNocLogs() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOC_LOGS)) || [];
  },

  addNocLog(log) {
    const logs = this.getNocLogs();
    logs.unshift(log); // mais recente primeiro
    if (logs.length > 50) logs.pop(); // limite de 50 logs
    localStorage.setItem(STORAGE_KEYS.NOC_LOGS, JSON.stringify(logs));
  },

  // Notifications
  getNotifications() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) || [];
  },

  addNotification(notification) {
    const list = this.getNotifications();
    list.unshift({
      id: Date.now(),
      text: notification.text,
      time: notification.time || 'Agora',
      read: false
    });
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
  },

  markNotificationsAsRead() {
    const list = this.getNotifications();
    list.forEach(n => n.read = true);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
  },

  // Theme
  getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark'; // Dark como padrão conforme SPEC.md
  },

  setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }
};

// Exportar globalmente para scripts vanilla utilizarem
window.AppStorage = storage;
