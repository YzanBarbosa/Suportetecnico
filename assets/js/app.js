// TechSupport Pro - Main Application Global Controller

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicializa o Tema (Dark/Light)
  initTheme();
  
  // 2. Injeta Componentes Compartilhados (Sidebar e Header)
  injectLayoutComponents();
  
  // 3. Aplica Micro-interações Globais (Efeitos de clique nos botões)
  initMicroInteractions();
});

// Detecção de Subpasta para caminhos relativos
const isSubpage = window.location.pathname.includes('/abertura_de_novo_chamado/') ||
                  window.location.pathname.includes('/detalhes_do_chamado_tk_4029/') ||
                  window.location.pathname.includes('/painel_de_suporte_t_cnico/') ||
                  window.location.pathname.includes('/protech_ops/') ||
                  window.location.pathname.includes('/relat_rios_e_m_tricas_de_desempenho/');
const prefix = isSubpage ? '../' : './';

// Gerenciamento de Tema
function initTheme() {
  const savedTheme = window.AppStorage.getTheme();
  const htmlEl = document.documentElement;
  
  if (savedTheme === 'dark') {
    htmlEl.classList.add('dark');
  } else {
    htmlEl.classList.remove('dark');
  }
}

function toggleTheme() {
  const htmlEl = document.documentElement;
  const currentTheme = htmlEl.classList.contains('dark') ? 'dark' : 'light';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  if (newTheme === 'dark') {
    htmlEl.classList.add('dark');
  } else {
    htmlEl.classList.remove('dark');
  }
  
  window.AppStorage.setTheme(newTheme);
  
  // Dispara evento para re-renderizar ícones de tema se necessário
  window.dispatchEvent(new CustomEvent('techsupport:theme-changed'));
}

// Injeção de Componentes HTML Compartilhados
function injectLayoutComponents() {
  const sidebarContainer = document.getElementById('sidebar-container');
  const headerContainer = document.getElementById('header-container');
  
  if (sidebarContainer) {
    sidebarContainer.innerHTML = getSidebarHtml();
    setActiveSidebarLink();
  }
  
  if (headerContainer) {
    headerContainer.innerHTML = getHeaderHtml();
    setupHeaderEvents();
  }
}

// Sidebar HTML Template
function getSidebarHtml() {
  return `
    <aside class="w-[260px] h-screen fixed left-0 top-0 bg-[#001736] dark:bg-[#070a0f] flex flex-col py-6 px-4 z-50 shadow-lg border-r border-[#002b5b]/50 dark:border-slate-800">
      <div class="px-3 mb-8">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white shadow-md">
            <span class="material-symbols-outlined text-[24px]">corporate_fare</span>
          </div>
          <div>
            <h1 class="font-bold text-white leading-tight text-lg">TechSupport</h1>
            <p class="text-xs text-blue-300 font-semibold uppercase tracking-wider">Ops Center</p>
          </div>
        </div>
      </div>
      
      <nav class="flex-1 flex flex-col gap-1.5">
        <a id="nav-dashboard" class="flex items-center gap-3 px-4 py-3 text-[#a9c7ff] hover:text-white hover:bg-white/5 transition-all rounded-lg font-medium text-sm click-feedback" href="${prefix}index.html">
          <span class="material-symbols-outlined">dashboard</span>
          <span>Dashboard</span>
        </a>
        <a id="nav-abrir-chamado" class="flex items-center gap-3 px-4 py-3 text-[#a9c7ff] hover:text-white hover:bg-white/5 transition-all rounded-lg font-medium text-sm click-feedback" href="${prefix}abertura_de_novo_chamado/index.html">
          <span class="material-symbols-outlined">add_circle</span>
          <span>Abrir Chamado</span>
        </a>
        <a id="nav-detalhes" class="flex items-center gap-3 px-4 py-3 text-[#a9c7ff] hover:text-white hover:bg-white/5 transition-all rounded-lg font-medium text-sm click-feedback" href="${prefix}detalhes_do_chamado_tk_4029/index.html">
          <span class="material-symbols-outlined">confirmation_number</span>
          <span>Detalhes TK-4029</span>
        </a>
        <a id="nav-painel" class="flex items-center gap-3 px-4 py-3 text-[#a9c7ff] hover:text-white hover:bg-white/5 transition-all rounded-lg font-medium text-sm click-feedback" href="${prefix}painel_de_suporte_t_cnico/index.html">
          <span class="material-symbols-outlined">engineering</span>
          <span>Painel Técnico</span>
        </a>
        <a id="nav-noc" class="flex items-center gap-3 px-4 py-3 text-[#a9c7ff] hover:text-white hover:bg-white/5 transition-all rounded-lg font-medium text-sm click-feedback" href="${prefix}protech_ops/index.html">
          <span class="material-symbols-outlined">monitoring</span>
          <span>ProTech Ops (NOC)</span>
        </a>
        <a id="nav-relatorios" class="flex items-center gap-3 px-4 py-3 text-[#a9c7ff] hover:text-white hover:bg-white/5 transition-all rounded-lg font-medium text-sm click-feedback" href="${prefix}relat_rios_e_m_tricas_de_desempenho/index.html">
          <span class="material-symbols-outlined">analytics</span>
          <span>Relatórios</span>
        </a>
      </nav>
      
      <div class="mt-auto pt-4 border-t border-blue-900/40 dark:border-slate-800 flex flex-col gap-2">
        <button onclick="alert('Central de Ajuda rápida: ramal interno 9000 ou suporte@empresa.com')" class="w-full py-2.5 bg-blue-900/30 hover:bg-blue-900/50 text-[#a9c7ff] rounded-lg transition-colors font-medium text-xs flex items-center justify-center gap-2 border border-blue-800/30">
          <span class="material-symbols-outlined text-[16px]">help</span>
          Ajuda Rápida
        </button>
        <button onclick="resetData()" class="w-full py-2.5 hover:bg-red-500/10 text-red-400 hover:text-red-300 rounded-lg transition-colors font-medium text-xs flex items-center justify-center gap-2">
          <span class="material-symbols-outlined text-[16px]">restart_alt</span>
          Resetar Dados (Simulação)
        </button>
      </div>
    </aside>
  `;
}

// Configura o item de menu ativo na Sidebar
function setActiveSidebarLink() {
  const path = window.location.pathname;
  let activeId = 'nav-dashboard';
  
  if (path.includes('/abertura_de_novo_chamado/')) {
    activeId = 'nav-abrir-chamado';
  } else if (path.includes('/detalhes_do_chamado_tk_4029/')) {
    activeId = 'nav-detalhes';
  } else if (path.includes('/painel_de_suporte_t_cnico/')) {
    activeId = 'nav-painel';
  } else if (path.includes('/protech_ops/')) {
    activeId = 'nav-noc';
  } else if (path.includes('/relat_rios_e_m_tricas_de_desempenho/')) {
    activeId = 'nav-relatorios';
  }
  
  const activeLink = document.getElementById(activeId);
  if (activeLink) {
    activeLink.classList.remove('text-[#a9c7ff]', 'hover:bg-white/5');
    activeLink.classList.add('bg-blue-600', 'text-white', 'shadow-md');
    const icon = activeLink.querySelector('.material-symbols-outlined');
    if (icon) icon.style.fontVariationSettings = "'FILL' 1";
  }
}

// Header HTML Template
function getHeaderHtml() {
  const isDark = document.documentElement.classList.contains('dark');
  const notifications = window.AppStorage.getNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return `
    <header class="h-16 fixed top-0 right-0 left-[260px] bg-white dark:bg-[#131924] border-b border-slate-200 dark:border-slate-800 flex justify-between items-center px-6 z-40 shadow-sm transition-colors duration-200">
      <!-- Busca Global -->
      <div class="relative w-96">
        <div class="flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-2 border border-transparent focus-within:border-blue-500 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all">
          <span class="material-symbols-outlined text-slate-400 mr-2 text-md">search</span>
          <input id="global-search-input" class="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400 outline-none text-slate-700 dark:text-slate-200" placeholder="Buscar por ID, Categoria, Solicitante..." type="text"/>
        </div>
        <!-- Resultados da Busca Global -->
        <div id="search-results-dropdown" class="hidden absolute left-0 right-0 top-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-50 overflow-hidden max-h-80 overflow-y-auto">
        </div>
      </div>
      
      <!-- Lado Direito -->
      <div class="flex items-center gap-4">
        <!-- Alternador de Tema -->
        <button id="theme-toggle-btn" class="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors click-feedback" title="Alternar Tema">
          <span class="material-symbols-outlined">${isDark ? 'light_mode' : 'dark_mode'}</span>
        </button>
        
        <!-- Notificações Dropdown Container -->
        <div class="relative">
          <button id="notifications-bell-btn" class="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors relative click-feedback">
            <span class="material-symbols-outlined">notifications</span>
            ${unreadCount > 0 ? `<span id="notifications-badge" class="absolute top-1.5 right-1.5 w-4 h-4 bg-red-600 rounded-full border border-white dark:border-slate-900 flex items-center justify-center text-[9px] text-white font-bold">${unreadCount}</span>` : ''}
          </button>
          
          <!-- Dropdown Notificações -->
          <div id="notifications-dropdown" class="hidden absolute right-0 top-12 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-50 overflow-hidden">
            <div class="px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <span class="font-bold text-sm text-slate-700 dark:text-slate-200">Alertas e Notificações</span>
              ${unreadCount > 0 ? `<button onclick="markAllNotificationsAsRead()" class="text-xs text-blue-600 dark:text-blue-400 hover:underline">Marcar tudo como lido</button>` : ''}
            </div>
            <div class="divide-y divide-slate-100 dark:divide-slate-700 max-h-64 overflow-y-auto">
              ${notifications.length === 0 ? `
                <div class="p-4 text-center text-xs text-slate-400 dark:text-slate-500">Sem notificações recentes</div>
              ` : notifications.map(n => `
                <div class="p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 flex flex-col gap-0.5 ${!n.read ? 'bg-blue-50/20 dark:bg-blue-900/10' : ''}">
                  <p class="text-xs text-slate-700 dark:text-slate-200 ${!n.read ? 'font-medium' : ''}">${n.text}</p>
                  <span class="text-[10px] text-slate-400">${n.time}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
        
        <div class="h-6 w-[1px] bg-slate-200 dark:bg-slate-700"></div>
        
        <!-- Perfil do Usuário -->
        <div class="relative">
          <button id="user-profile-btn" class="flex items-center gap-3 p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors click-feedback">
            <img class="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-600 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrwGaD8uEbfLm9efYMV-sqHN2layhkffvgTQdM08pKX-H8FFB95nIn6O6UlO9so_FDk1PcFHK5GqOSzrNBt5MQXCcpfOO4gj6GeXwUIcoNmLj8btLKiDJR5mMibAukj1Lj0fFJUSxTL_HC44Qv0ehmQ0e3BHZSukf84vdcgWhMjdMCHCDtrqRmAUG86Smc4XEIFQj4PASUPqxrIsUYDdvYCF6t488H6Cjt0octaWq6QQ9Fm1OvnGyFf5SXwzxPZzz6YPzt1oiPpwA" alt="Avatar"/>
            <span class="text-sm font-semibold pr-2 text-slate-700 dark:text-slate-200 hidden md:block">Ricardo Silva</span>
            <span class="material-symbols-outlined text-slate-400 text-xs hidden md:block">expand_more</span>
          </button>
          
          <!-- Dropdown Perfil -->
          <div id="user-dropdown" class="hidden absolute right-0 top-12 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-50 py-1">
            <div class="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
              <p class="text-xs text-slate-400 dark:text-slate-500">Agente Conectado</p>
              <p class="text-sm font-bold text-slate-700 dark:text-slate-200 truncate">Ricardo Silva</p>
            </div>
            <a href="#" onclick="alert('Meu perfil: Ricardo Silva. Suporte Nível 2.')" class="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <span class="material-symbols-outlined text-sm">person</span>
              Meu Perfil
            </a>
            <a href="#" onclick="alert('Configurações do sistema')" class="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <span class="material-symbols-outlined text-sm">settings</span>
              Configurações
            </a>
            <hr class="border-slate-100 dark:border-slate-700 my-1"/>
            <a href="#" onclick="resetData()" class="flex items-center gap-2 px-4 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors font-medium">
              <span class="material-symbols-outlined text-sm">logout</span>
              Sair / Reset
            </a>
          </div>
        </div>
      </div>
    </header>
  `;
}

// Configura eventos interativos do Header
function setupHeaderEvents() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const notificationsBellBtn = document.getElementById('notifications-bell-btn');
  const notificationsDropdown = document.getElementById('notifications-dropdown');
  const userProfileBtn = document.getElementById('user-profile-btn');
  const userDropdown = document.getElementById('user-dropdown');
  const searchInput = document.getElementById('global-search-input');
  const searchDropdown = document.getElementById('search-results-dropdown');
  
  // Alternar Tema
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleTheme();
      // Atualiza o ícone
      const isDark = document.documentElement.classList.contains('dark');
      themeToggleBtn.querySelector('span').innerText = isDark ? 'light_mode' : 'dark_mode';
    });
  }
  
  // Dropdown Notificações
  if (notificationsBellBtn) {
    notificationsBellBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notificationsDropdown.classList.toggle('hidden');
      userDropdown.classList.add('hidden');
      searchDropdown.classList.add('hidden');
    });
  }
  
  // Dropdown Perfil
  if (userProfileBtn) {
    userProfileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      userDropdown.classList.toggle('hidden');
      notificationsDropdown.classList.add('hidden');
      searchDropdown.classList.add('hidden');
    });
  }
  
  // Fecha dropdowns ao clicar fora
  document.addEventListener('click', () => {
    if (notificationsDropdown) notificationsDropdown.classList.add('hidden');
    if (userDropdown) userDropdown.classList.add('hidden');
    if (searchDropdown) searchDropdown.classList.add('hidden');
  });
  
  // Busca Global
  if (searchInput && searchDropdown) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (query.length < 2) {
        searchDropdown.classList.add('hidden');
        return;
      }
      
      const tickets = window.AppStorage.getTickets();
      const results = tickets.filter(t => 
        t.id.toLowerCase().includes(query) ||
        t.assunto.toLowerCase().includes(query) ||
        t.categoria.toLowerCase().includes(query) ||
        t.solicitante.toLowerCase().includes(query)
      );
      
      if (results.length === 0) {
        searchDropdown.innerHTML = `<div class="p-4 text-xs text-center text-slate-400 dark:text-slate-500">Nenhum chamado encontrado</div>`;
      } else {
        searchDropdown.innerHTML = results.map(t => {
          // Define badge de status
          let statusBadge = '';
          if (t.status === 'Resolvido' || t.status === 'Concluído') {
            statusBadge = `<span class="px-2 py-0.5 bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 text-[10px] rounded">Resolvido</span>`;
          } else if (t.status === 'Pendente') {
            statusBadge = `<span class="px-2 py-0.5 bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300 text-[10px] rounded">Pendente</span>`;
          } else {
            statusBadge = `<span class="px-2 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[10px] rounded">Em Progresso</span>`;
          }
          
          return `
            <a href="${prefix}detalhes_do_chamado_tk_4029/index.html?id=${t.id}" class="flex flex-col gap-1 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 border-b border-slate-100 dark:border-slate-700/50 last:border-b-0">
              <div class="flex justify-between items-center">
                <span class="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">${t.id}</span>
                ${statusBadge}
              </div>
              <p class="text-xs font-medium text-slate-700 dark:text-slate-200 line-clamp-1">${t.assunto}</p>
              <div class="flex justify-between text-[10px] text-slate-400">
                <span>Cat: ${t.categoria}</span>
                <span>Por: ${t.solicitante}</span>
              </div>
            </a>
          `;
        }).join('');
      }
      searchDropdown.classList.remove('hidden');
    });
    
    searchInput.addEventListener('click', (e) => {
      e.stopPropagation();
      if (searchInput.value.trim().length >= 2) {
        searchDropdown.classList.remove('hidden');
      }
    });
  }
}

// Ouvinte global para atualização de notificações
window.addEventListener('techsupport:notifications-updated', () => {
  const headerContainer = document.getElementById('header-container');
  if (headerContainer) {
    headerContainer.innerHTML = getHeaderHtml();
    setupHeaderEvents();
  }
});

// Marca todas as notificações como lidas
window.markAllNotificationsAsRead = function() {
  window.NotificationsManager.markAsRead();
};

// Reseta os dados no localStorage para o estado padrão
window.resetData = function() {
  if (confirm('Deseja redefinir os dados simulados do sistema? Todos os novos chamados e comentários criados serão removidos.')) {
    localStorage.clear();
    alert('Dados limpos com sucesso. A página será recarregada.');
    window.location.reload();
  }
};

// Micro-interações de Clique
function initMicroInteractions() {
  document.addEventListener('mousedown', (e) => {
    const el = e.target.closest('.click-feedback');
    if (el) el.classList.add('scale-95');
  });
  
  document.addEventListener('mouseup', (e) => {
    const el = e.target.closest('.click-feedback');
    if (el) el.classList.remove('scale-95');
  });
  
  document.addEventListener('mouseleave', (e) => {
    const el = e.target.closest('.click-feedback');
    if (el) el.classList.remove('scale-95');
  });
}
