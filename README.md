# OrangeHRM — Automação E2E com Cypress

[![Executar Testes Cypress](https://github.com/rodrigoferreira-ti/orangehrm-e2e-automation/actions/workflows/main.yml/badge.svg)](https://github.com/rodrigoferreira-ti/orangehrm-e2e-automation/actions/workflows/main.yml)

Suíte de testes End-to-End (E2E) com Cypress para os principais fluxos da aplicação OrangeHRM, estruturada com foco em isolamento de testes, manutenibilidade de seletores e execução contínua via GitHub Actions.

## Decisões Técnicas

- **Isolamento de testes (`testIsolation: true`):** cada `it()` executa em um estado limpo de browser (cookies, storage e sessão zerados), evitando dependência de ordem e flakiness entre cenários.
- **Centralização de seletores (`support/elements/`):** mapeamento de elementos semânticos separado dos arquivos de teste, reduzindo o impacto de mudanças na interface.
- **Reutilização com Custom Commands (`support/commands.js`):** encapsulamento de ações recorrentes (como `cy.login()`) para manter os cenários legíveis e enxutos.
- **Separação de massa de dados (`fixtures/`):** credenciais e dados de teste isolados em JSON, desacoplados da lógica de automação.

## Cenários Cobertos

- Validação de elementos estruturais e links institucionais/redes sociais na tela inicial
- Fluxo de recuperação de senha (*Reset Password*)
- Autenticação com credenciais válidas
- Validação de mensagem de erro para credenciais inválidas

## Estrutura do Projeto

```text
orangehrm-e2e-automation/
├── .github/
│   └── workflows/
│       └── main.yml        # Pipeline CI (execução headless + upload de evidências em falhas)
├── cypress/
│   ├── e2e/                # Especificações de testes (.cy.js)
│   ├── fixtures/           # Massa estática de testes (JSON)
│   └── support/
│       ├── elements/       # Mapeamento centralizado de seletores
│       ├── commands.js     # Custom commands (ex: cy.login)
│       └── e2e.js          # Hooks e configurações globais
├── cypress.config.js
└── package.json
```

## Como Executar Localmente

### Pré-requisitos

- Node.js 20+
- npm

### Instalação

```bash
git clone https://github.com/rodrigoferreira-ti/orangehrm-e2e-automation.git
cd orangehrm-e2e-automation
npm install
```

### Execução

Modo interativo (interface do Cypress):

```bash
npx cypress open
```

Modo headless (terminal / CI):

```bash
npx cypress run
```

## Integração Contínua (CI/CD)

O workflow em `.github/workflows/main.yml` executa a suíte automaticamente em todo `push` e `pull_request` na branch `main`, em ambiente `ubuntu-latest`. Screenshots e vídeos são anexados como artefatos apenas quando ocorre falha (`if: failure()`).

## Próximos Passos

- Reaproveitamento de sessão autenticada com `cy.session()` para os cenários de Dashboard
- Cobertura dos módulos autenticados (widgets do Dashboard, busca na sidebar e modal *About*)

## Autor

Rodrigo Ferreira — [github.com/rodrigoferreira-ti](https://github.com/rodrigoferreira-ti)
