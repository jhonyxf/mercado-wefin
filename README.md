# Mercado de Pulgas dos Mil Saberes - Sistema de Conversão de Moedas

Este projeto foi desenvolvido como parte de um desafio técnico para desenvolvedor Angular, implementando um sistema de conversão de moedas para o Reino de SRM, cidade de Wefin.

## 📋 Sobre o Projeto

O sistema permite aos mercadores de Wefin realizar conversões entre duas moedas:
- **Ouro Real** - Moeda principal do reino
- **Tibar** - Moeda dos anãos comerciantes

### Funcionalidades Implementadas

#### 🔄 Painel de Conversão
- Consulta da taxa atual de conversão (Ouro Real ↔ Tibar)
- Formulário de conversão com validações
- Atualização da taxa de câmbio via modal
- Cálculo automático do valor convertido
- Registro de transações realizadas

#### 📊 Histórico de Transações
- Tabela interativa com todas as conversões realizadas
- Filtros avançados por:
  - Tipo de moeda (origem/destino)
  - Intervalo de datas
  - Faixa de valores
- Paginação para grandes volumes de dados
- Modal com detalhes completos da transação
- Design responsivo para dispositivos móveis

#### ✨ Características Técnicas
- Gerenciamento de estado reativo com RxJS
- Simulação de API com dados mockados
- Validações de formulário robustas
- Interface responsiva e acessível
- Testes unitários implementados

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm (versão 8 ou superior)
- Angular CLI 16

### Instalação

1. **Clone ou extraia o projeto**
   ```bash
   cd mercado-wefin
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute o servidor de desenvolvimento**
   ```bash
   ng serve
   ```

4. **Acesse a aplicação**
   - Abra o navegador em `http://localhost:4200`
   - A aplicação será recarregada automaticamente quando você modificar os arquivos

### Build de Produção

Para gerar o build de produção:
```bash
ng build --configuration production
```

Os arquivos serão gerados na pasta `dist/mercado-wefin/`.

## 🧪 Executar Testes

### Testes Unitários
```bash
ng test
```

### Testes End-to-End
```bash
ng e2e
```

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── components/
│   │   ├── conversion-panel/          # Painel de conversão
│   │   ├── transaction-history/       # Histórico de transações
│   │   ├── rate-update-modal/         # Modal de atualização de taxa
│   │   └── transaction-detail-modal/  # Modal de detalhes da transação
│   ├── services/
│   │   ├── currency.service.ts        # Serviço de moedas e taxas
│   │   └── transaction.service.ts     # Serviço de transações
│   ├── models/
│   │   └── transaction.model.ts       # Modelos de dados
│   └── app.component.*                # Componente principal
├── assets/                            # Recursos estáticos
└── styles.css                         # Estilos globais
```

## 🎨 Design e UX

### Tema Visual
- Inspirado no contexto medieval/fantástico do Reino de SRM
- Paleta de cores harmoniosa com gradientes
- Interface limpa e profissional
- Elementos visuais que remetem ao comércio e às moedas

### Responsividade
- Layout adaptável para desktop, tablet e mobile
- Tabelas otimizadas para telas pequenas
- Modais responsivos
- Navegação touch-friendly

## 🔧 Tecnologias Utilizadas

- **Angular 16** - Framework principal
- **TypeScript** - Linguagem de programação
- **RxJS** - Programação reativa
- **CSS3** - Estilização e animações
- **Jasmine/Karma** - Testes unitários
- **Angular CLI** - Ferramentas de desenvolvimento

## 📊 Funcionalidades Detalhadas

### Conversão de Moedas
- Taxa inicial: 1 Ouro Real = 2.5 Tibares
- Conversão bidirecional (Ouro Real ↔ Tibar)
- Validação de valores (apenas números positivos)
- Cálculo automático em tempo real
- Histórico de todas as conversões

### Filtros Avançados
- **Moeda de Origem/Destino**: Filtrar por tipo de moeda
- **Período**: Definir intervalo de datas
- **Valor**: Estabelecer faixa de valores mínimo/máximo
- **Limpeza**: Botão para resetar todos os filtros

### Paginação
- 5 transações por página (configurável)
- Navegação entre páginas
- Indicador de registros exibidos
- Controles de página anterior/próxima

## 🧪 Cobertura de Testes

### Serviços Testados
- `CurrencyService`: Conversões e atualizações de taxa
- `TransactionService`: Gerenciamento de transações

### Componentes Testados
- `ConversionPanelComponent`: Funcionalidades do painel principal
- Validações de formulário
- Interações do usuário

### Cenários de Teste
- Conversões matemáticas corretas
- Validações de entrada
- Gerenciamento de estado
- Simulação de chamadas de API

## 🚀 Melhorias Futuras

### Funcionalidades
- Integração com API real
- Histórico de taxas de câmbio
- Exportação de relatórios
- Notificações de mudanças de taxa
- Múltiplas moedas
- Calculadora avançada

### Técnicas
- Implementação de PWA
- Testes E2E completos
- Internacionalização (i18n)
- Otimizações de performance
- Acessibilidade aprimorada

## 📝 Notas de Desenvolvimento

### Decisões Arquiteturais
- Uso de Reactive Forms para validações robustas
- Serviços injetáveis para separação de responsabilidades
- Observables para gerenciamento de estado reativo
- Componentes modulares e reutilizáveis

### Padrões Implementados
- Single Responsibility Principle
- Separation of Concerns
- Reactive Programming
- Component-Service Pattern

### Simulação de API
- Dados mockados em memória
- Delays simulados com setTimeout
- Observables para simular chamadas assíncronas
- Estado persistente durante a sessão

## 👥 Contato

Projeto desenvolvido como desafio técnico para vaga de desenvolvedor Angular.

---

**Reino de SRM - Cidade de Wefin**  
*Sistema desenvolvido para facilitar o comércio entre Ouro Real e Tibar*

