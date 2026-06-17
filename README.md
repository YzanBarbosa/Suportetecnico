# 🛠️ TechSupport Pro

> Portal de Suporte Técnico corporativo com painel NOC integrado — desenvolvido em HTML, CSS e JavaScript puro.

![Preview](screen.png)

---

## 📋 Sobre o Projeto

O **TechSupport Pro** é um sistema completo de gestão de chamados de suporte técnico com:

- **Portal do Usuário** — Abertura e acompanhamento de chamados
- **Painel de Suporte** — Gestão e triagem de chamados pela equipe técnica
- **Relatórios e Métricas** — Dashboard com gráficos e KPIs de desempenho
- **ProTech Ops (NOC)** — Centro de Operações de Rede com monitoramento em tempo real

## 🚀 Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 📝 Abertura de Chamados | Formulário completo com categorias, prioridades e anexos |
| 🔍 Busca Global | Pesquisa unificada em todos os chamados |
| 🌙 Dark Mode | Alternador de tema claro/escuro persistente |
| 📊 Dashboard | Gráficos em tempo real com Chart.js |
| 🖥️ NOC | Monitor de eventos de rede com logs automáticos |
| 💬 Comentários | Sistema de interação nos chamados |

## 🗂️ Estrutura do Projeto

```
📁 TechSupport Pro
├── index.html                          # Dashboard principal
├── abertura_de_novo_chamado/           # Formulário de abertura de chamados
│   └── index.html
├── detalhes_do_chamado_tk_4029/        # Detalhes de chamado individual
│   └── index.html
├── painel_de_suporte_t_cnico/          # Painel da equipe de suporte
│   └── index.html
├── relat_rios_e_m_tricas_de_desempenho/# Relatórios e gráficos de desempenho
│   └── index.html
├── protech_ops/                        # Centro NOC de operações
│   └── index.html
└── assets/
    ├── css/
    │   └── style.css                   # Design system completo
    └── js/
        ├── app.js                      # Lógica principal e navegação
        ├── storage.js                  # Persistência via localStorage
        ├── notifications.js            # Sistema de notificações
        └── charts.js                   # Integração Chart.js
```

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Semântico e acessível
- **CSS3 Vanilla** — Design System com variáveis, dark mode e animações
- **JavaScript ES6+** — Módulos, eventos customizados e localStorage
- **[Chart.js](https://www.chartjs.org/)** — Gráficos interativos via CDN
- **[Google Fonts](https://fonts.google.com/)** — Tipografia (Inter)
- **[Font Awesome](https://fontawesome.com/)** — Ícones via CDN

## ▶️ Como Executar Localmente

Este projeto é uma aplicação web estática. Para rodar localmente com um servidor de desenvolvimento:

```bash
# Usando npx (recomendado — sem instalação)
npx http-server -p 8080

# Ou com Python (se disponível)
python -m http.server 8080
```

Depois, acesse: **http://localhost:8080**

> ⚠️ **Importante:** Abrir o `index.html` diretamente pelo navegador (`file://`) pode causar problemas com carregamento de módulos JS. Use sempre um servidor local.

## 🔒 Segurança e Dados

- Todos os dados são armazenados **localmente no navegador** via `localStorage`
- Nenhuma chamada a APIs externas ou envio de dados a servidores
- Nenhuma credencial, chave de API ou senha hardcoded

## 📄 Licença

Este projeto é desenvolvido para fins educacionais e de demonstração.

---

*Desenvolvido com ❤️ — TechSupport Pro v1.0*
