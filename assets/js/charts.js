// TechSupport Pro - Chart.js Integration Module

// Configurações globais do Chart.js baseadas no tema atual
function getChartThemeColors() {
  const isDark = document.documentElement.classList.contains('dark');
  return {
    text: isDark ? '#94a3b8' : '#64748b',
    grid: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(100, 116, 139, 0.1)',
    primary: '#3b82f6',
    secondary: '#64748b',
    primaryAlpha: 'rgba(59, 130, 246, 0.2)',
    success: '#22c55e',
    warning: '#eab308',
    danger: '#ef4444'
  };
}

const charts = {
  instances: {},

  // Inicializa os gráficos da Dashboard Principal (index.html)
  initDashboardCharts(canvasIdVolume, canvasIdCategoria) {
    this.destroyCharts(); // Limpa instâncias anteriores se houver

    const colors = getChartThemeColors();
    const tickets = window.AppStorage.getTickets();

    // 1. Gráfico de Volume de Chamados (Últimos 7 dias)
    const ctxVolume = document.getElementById(canvasIdVolume);
    if (ctxVolume) {
      // Dados simulados base para os últimos 7 dias, mas ponderado com o total real de tickets
      const volumeData = [45, 32, 68, 51, 22, 42, tickets.length + 30]; 
      
      this.instances.volume = new Chart(ctxVolume, {
        type: 'bar',
        data: {
          labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
          datasets: [{
            label: 'Chamados Criados',
            data: volumeData,
            backgroundColor: colors.primary,
            borderRadius: 6,
            hoverBackgroundColor: '#2563eb'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { cornerRadius: 4 }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: colors.text }
            },
            y: {
              grid: { color: colors.grid },
              ticks: { color: colors.text, stepSize: 15 }
            }
          }
        }
      });
    }

    // 2. Gráfico de Distribuição por Categoria (Doughnut)
    const ctxCategoria = document.getElementById(canvasIdCategoria);
    if (ctxCategoria) {
      // Faz a contagem dinâmica de categorias
      const categories = ['Rede', 'Hardware', 'Software', 'Acesso', 'Segurança'];
      const counts = { Rede: 0, Hardware: 0, Software: 0, Acesso: 0, Segurança: 0 };
      
      tickets.forEach(t => {
        const cat = t.categoria;
        if (counts.hasOwnProperty(cat)) {
          counts[cat]++;
        } else if (cat === 'Telefonia' || cat === 'Telecomunicações') {
          counts['Rede']++; // junta telecomunicações em rede para consistência do gráfico do spec
        } else {
          counts['Software']++; // fallback
        }
      });

      // Se todas contagens forem zero (caso raro de limpeza total), coloca um valor padrão
      const dataValues = categories.map(cat => counts[cat] || 1);

      this.instances.categoria = new Chart(ctxCategoria, {
        type: 'doughnut',
        data: {
          labels: categories,
          datasets: [{
            data: dataValues,
            backgroundColor: [
              '#3b82f6', // Rede - Azul
              '#f59e0b', // Hardware - Amarelo/Laranja
              '#10b981', // Software - Verde
              '#8b5cf6', // Acesso - Roxo
              '#ef4444'  // Segurança - Vermelho
            ],
            borderWidth: 2,
            borderColor: document.documentElement.classList.contains('dark') ? '#131924' : '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                color: colors.text,
                boxWidth: 12,
                font: { size: 11 }
              }
            },
            tooltip: { cornerRadius: 4 }
          },
          cutout: '65%'
        }
      });
    }
  },

  // Inicializa os gráficos da Página de Relatórios e Métricas
  initReportsCharts(canvasIdCatBar, canvasIdSlaLine, canvasIdResolvidosArea, canvasIdTmaDonut) {
    this.destroyCharts();

    const colors = getChartThemeColors();
    const tickets = window.AppStorage.getTickets();

    // 1. Chamados por Categoria (Bar Chart)
    const ctxCatBar = document.getElementById(canvasIdCatBar);
    if (ctxCatBar) {
      // Contagem dinâmica
      const categories = ['Rede', 'Hardware', 'Software', 'Acesso', 'Segurança'];
      const counts = { Rede: 0, Hardware: 0, Software: 0, Acesso: 0, Segurança: 0 };
      tickets.forEach(t => {
        const cat = t.categoria;
        if (counts.hasOwnProperty(cat)) counts[cat]++;
      });
      const dataValues = categories.map(cat => counts[cat]);

      this.instances.reportCatBar = new Chart(ctxCatBar, {
        type: 'bar',
        data: {
          labels: categories,
          datasets: [{
            label: 'Quantidade',
            data: dataValues,
            backgroundColor: ['#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#ef4444'],
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: colors.text }, grid: { display: false } },
            y: { ticks: { color: colors.text }, grid: { color: colors.grid } }
          }
        }
      });
    }

    // 2. SLA Mensal (Line Chart)
    const ctxSlaLine = document.getElementById(canvasIdSlaLine);
    if (ctxSlaLine) {
      this.instances.reportSlaLine = new Chart(ctxSlaLine, {
        type: 'line',
        data: {
          labels: ['Ago', 'Set', 'Out', 'Nov', 'Dez', 'Jan'],
          datasets: [{
            label: 'Cumprimento de SLA (%)',
            data: [92.4, 94.1, 93.8, 95.2, 96.0, 98.4],
            borderColor: colors.success,
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            fill: true,
            tension: 0.3,
            borderWidth: 3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: colors.text }, grid: { display: false } },
            y: { 
              ticks: { color: colors.text }, 
              grid: { color: colors.grid },
              min: 80,
              max: 100
            }
          }
        }
      });
    }

    // 3. Chamados Resolvidos (Area Chart)
    const ctxResolvidosArea = document.getElementById(canvasIdResolvidosArea);
    if (ctxResolvidosArea) {
      this.instances.reportResolvidosArea = new Chart(ctxResolvidosArea, {
        type: 'line',
        data: {
          labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
          datasets: [{
            label: 'Resolvidos',
            data: [25, 30, 45, 38, 42, 15, 20],
            borderColor: colors.primary,
            backgroundColor: 'rgba(59, 130, 246, 0.15)',
            fill: true,
            tension: 0.4,
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: colors.text }, grid: { display: false } },
            y: { ticks: { color: colors.text }, grid: { color: colors.grid } }
          }
        }
      });
    }

    // 4. Tempo Médio de Atendimento (Donut Chart)
    const ctxTmaDonut = document.getElementById(canvasIdTmaDonut);
    if (ctxTmaDonut) {
      this.instances.reportTmaDonut = new Chart(ctxTmaDonut, {
        type: 'doughnut',
        data: {
          labels: ['< 1 Hora', '1-4 Horas', '4-12 Horas', '> 12 Horas'],
          datasets: [{
            data: [40, 35, 15, 10],
            backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                color: colors.text,
                font: { size: 11 }
              }
            }
          },
          cutout: '70%'
        }
      });
    }
  },

  destroyCharts() {
    Object.keys(this.instances).forEach(key => {
      if (this.instances[key]) {
        this.instances[key].destroy();
      }
    });
    this.instances = {};
  }
};

// Escuta a mudança de tema para atualizar as cores dos gráficos
window.addEventListener('techsupport:theme-changed', () => {
  // Se o gráfico de volume existir, reinicializa para aplicar as novas cores de grid/texto
  const isDashboard = document.getElementById('chart-dashboard-volume') !== null;
  const isReports = document.getElementById('chart-report-cat-bar') !== null;
  
  if (isDashboard) {
    charts.initDashboardCharts('chart-dashboard-volume', 'chart-dashboard-categoria');
  }
  if (isReports) {
    charts.initReportsCharts(
      'chart-report-cat-bar', 
      'chart-report-sla-line', 
      'chart-report-resolvidos-area', 
      'chart-report-tma-donut'
    );
  }
});

// Exporta globalmente
window.AppCharts = charts;
