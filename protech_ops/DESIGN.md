---
name: ProTech Ops
colors:
  surface: '#faf9fe'
  surface-dim: '#dad9de'
  surface-bright: '#faf9fe'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f8'
  surface-container: '#eeedf2'
  surface-container-high: '#e8e7ec'
  surface-container-highest: '#e3e2e7'
  on-surface: '#1a1c1f'
  on-surface-variant: '#43474f'
  inverse-surface: '#2f3034'
  inverse-on-surface: '#f1f0f5'
  outline: '#747780'
  outline-variant: '#c4c6d0'
  surface-tint: '#405f91'
  primary: '#001736'
  on-primary: '#ffffff'
  primary-container: '#002b5b'
  on-primary-container: '#7594ca'
  inverse-primary: '#a9c7ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#2f0c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#4f1c02'
  on-tertiary-container: '#cd805d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#a9c7ff'
  on-primary-fixed: '#001b3d'
  on-primary-fixed-variant: '#264778'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#ffb596'
  on-tertiary-fixed: '#360f00'
  on-tertiary-fixed-variant: '#713619'
  background: '#faf9fe'
  on-background: '#1a1c1f'
  surface-variant: '#e3e2e7'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  mono-label:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1440px
  sidebar-width: 260px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style

A personalidade da marca é centrada em **eficiência, confiabilidade e precisão técnica**. O objetivo é reduzir a carga cognitiva de agentes de suporte, transformando dados complexos em uma interface organizada e acionável.

O sistema de design adota uma estética **Corporate / Modern**, priorizando o rigor funcional sobre o decorativo. A interface utiliza uma estrutura sistemática baseada em camadas claras, permitindo que as informações críticas de suporte (como SLAs e criticidade de chamados) se destaquem instantaneamente. O tom de voz visual é calmo, profissional e focado na resolução de problemas.

## Colors

A paleta é fundamentada no **Navy Blue** (Primária), que evoca autoridade e estabilidade técnica. O fundo utiliza um cinza muito claro para reduzir o brilho da tela durante longas jornadas de trabalho, mantendo o contraste necessário para legibilidade.

As cores de status são aplicadas de forma semântica:
- **Critical (Vermelho):** Urgência máxima, interrupção de serviço.
- **Waiting (Amarelo):** Pendência de ação do usuário ou terceiro.
- **Completed (Verde):** Sucesso e encerramento de ciclo.
- **IT (Azul):** Atribuição interna ou técnica específica.

## Typography

Utilizamos a **Inter** por sua neutralidade e excelente renderização em telas de alta densidade de dados. A hierarquia é estritamente funcional:
- **Headlines:** Usados para títulos de dashboards e seções principais.
- **Body:** Otimizado para leitura de logs, descrições de tickets e mensagens de chat.
- **Labels:** Utilizados em cabeçalhos de tabelas e metadados.
- **Mono-label:** (Opcional) Para IDs de tickets e endereços IP, garantindo distinção visual de caracteres.

## Layout & Spacing

O layout segue um modelo de **Grid Fluida** com uma barra lateral (sidebar) fixa à esquerda. O conteúdo principal expande-se para preencher o espaço, mas respeita uma largura máxima de 1440px para evitar linhas de leitura excessivamente longas em monitores ultrawide.

- **Desktop:** Sidebar de 260px + Grid de 12 colunas com gutters de 24px.
- **Tablet:** Sidebar colapsada para ícones + Grid de 8 colunas.
- **Mobile:** Layout de coluna única, margens de 16px, e sidebar oculta em menu hambúrguer.
- **Ritmo Vertical:** Baseado em múltiplos de 4px para garantir alinhamento rigoroso entre elementos de texto e componentes de formulário.

## Elevation & Depth

A profundidade neste sistema de design é comunicada através de **Tonal Layers** e sombras ambientes sutis. O objetivo é separar claramente o plano de fundo das áreas de interação e visualização de dados.

- **Nível 0 (Fundo):** Light Gray (#F8FAFC), totalmente plano.
- **Nível 1 (Cards e Tabelas):** Superfícies brancas com uma sombra de repouso muito leve (Blur: 4px, Opacity: 5%, Y: 2px) e uma borda de 1px em cinza claro para definição.
- **Nível 2 (Popovers e Menus):** Sombras mais profundas e difundidas para indicar sobreposição (Blur: 12px, Opacity: 10%, Y: 4px).
- **Interação:** Estados de "hover" em cards podem elevar levemente a sombra para indicar interatividade.

## Shapes

Adotamos a configuração **Soft** (border-radius: 4px). Esta escolha equilibra a seriedade de um ambiente corporativo com a modernidade de interfaces atuais. 

- **Botões e Inputs:** 4px de arredondamento.
- **Cards Principais:** 8px (rounded-lg) para criar uma contenção clara do conteúdo.
- **Badges de Status:** 2px ou totalmente retos para manter um aspecto mais técnico e menos "lúdico".

## Components

### Buttons
- **Primary:** Navy Blue com texto branco. Peso semibold.
- **Secondary:** Borda Navy Blue, fundo transparente ou cinza muito claro.
- **Ghost:** Sem borda, apenas texto, usado para ações secundárias em tabelas.

### Cards
Os cards são os principais recipientes de informação. Devem ter um preenchimento (padding) interno de 24px e bordas suaves. Devem conter cabeçalhos claros com divisores de 1px.

### Badges (Status)
Essenciais para a triagem visual. Devem usar cores de fundo suaves (tint) com texto na cor saturada correspondente para garantir contraste e acessibilidade. Ex: Crítico usa fundo vermelho claro com texto vermelho escuro.

### Structured Data Tables
As tabelas devem ser densas, mas legíveis. 
- Listras (zebra striping) suaves em cinza.
- Cabeçalhos fixos com tipografia `label-sm` em cinza escuro.
- Alinhamento numérico à direita e texto à esquerda.

### Sidebar Navigation
Fundo Navy Blue ou Cinza Escuro para contraste com a área de conteúdo. Os itens de menu devem ter estados Ativo, Hover e Inativo claramente distintos através de cor de destaque lateral ou mudança de opacidade do ícone.

### Input Fields
Bordas de 1px, tipografia `body-md`. O estado de foco deve usar um anel (ring) sutil na cor primária.