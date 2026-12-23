# OrangeHRM — Automação E2E e API com Cypress

[![Executar Testes Cypress](https://github.com/rodrigoferreira-ti/orangehrm-e2e-automation/actions/workflows/main.yml/badge.svg)](https://github.com/rodrigoferreira-ti/orangehrm-e2e-automation/actions/workflows/main.yml)

Suíte de testes automatizados (E2E e API REST) com Cypress para a aplicação OrangeHRM, estruturada com foco em isolamento de testes, reaproveitamento de sessão, manutenibilidade de seletores e execução contínua via GitHub Actions.

## Decisões Técnicas

- **Isolamento de testes (`testIsolation: true`):** cada `it()` executa em um estado limpo de browser (cookies, storage e sessão zerados), evitando dependência de ordem e flakiness entre cenários.
- **Reaproveitamento de sessão (`cy.session()`):** encapsulado no custom command `cy.loginSession()`, permite autenticar uma única vez nos fluxos internos e de API sem perder o isolamento entre testes.
- **Centralização de seletores (`support/elements/`):** mapeamento de elementos semânticos separado dos arquivos de teste (`home_elements.js` e `dashboard_elements.js`), reduzindo o impacto de mudanças na interface.
- **Separação de camadas (`e2e/api/`, `external_page/` e `internal_page/`):** organização clara entre testes de API REST (`cy.request`) e testes de interface (área pública e área autenticada).
- **Separação de massa de dados (`fixtures/`):** credenciais e dados de teste isolados em JSON, desacoplados da lógica de automação.

## Cenários Cobertos

### Interface — Área Pública (`external_page/home_page.cy.js`)
- Validação de elementos estruturais e links institucionais/redes sociais na tela inicial
- Fluxo de recuperação de senha (*Reset Password*)
- Autenticação com credenciais válidas e logout
- Validação de mensagem de erro para credenciais inválidas

### Interface — Dashboard (`internal_page/dashboard_page.cy.js`)
- Validação do título do Dashboard e dos widgets principais (*Time at Work*, *My Actions* e *Quick Launch*)
- Filtro dinâmico de módulos no campo de busca da barra lateral
- Abertura e fechamento do modal *About* pelo menu do usuário

### API REST (`api/orangehrm_api.cy.js`)
- `401 Unauthorized` — bloqueio de acesso ao endpoint `/api/v2/admin/users` sem autenticação
- `200 OK` — listagem autenticada de usuários com validação de contrato JSON (`data`, chaves obrigatórias e `meta.total`)
- `404 Not Found` — retorno adequado ao consultar usuário inexistente
- `422 Unprocessable Entity` — validação de erro ao enviar `POST` com payload inválido

## Estrutura do Projeto

```text
orangehrm-e2e-automation/
├── .github/
│   └── workflows/
│       └── main.yml                   # Pipeline CI (execução headless + upload de evidências em falhas)
├── cypress/
│   ├── e2e/
│   │   ├── api/
│   │   │   └── orangehrm_api.cy.js    # Testes de API REST (200, 401, 404, 422)
│   │   ├── external_page/
│   │   │   └── home_page.cy.js        # Testes E2E da tela de login / área pública
│   │   └── internal_page/
│   │       └── dashboard_page.cy.js   # Testes E2E da primeira camada do Dashboard
│   ├── fixtures/                      # Massa estática de testes (JSON)
│   └── support/
│       ├── elements/                  # Mapeamento centralizado de seletores
│       ├── commands.js                # Custom commands (cy.login e cy.loginSession)
│       └── e2e.js                     # Hooks e configurações globais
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

Modo headless (toda a suíte — API + E2E):

```bash
npx cypress run
```

Executar apenas os testes de API:

```bash
npx cypress run --spec cypress/e2e/api/orangehrm_api.cy.js
```

## Integração Contínua (CI/CD)

O workflow em `.github/workflows/main.yml` executa toda a suíte (API + E2E) automaticamente em todo `push` e `pull_request` na branch `main`, em ambiente `ubuntu-latest`. Screenshots e vídeos são anexados como artefatos apenas quando ocorre falha (`if: failure()`).

## Próximos Passos

- Interações nos atalhos de *Quick Launch* no Dashboard
- Testes de resiliência na interface simulando falhas de API (`500`) via `cy.intercept()`

## Autor

Rodrigo Ferreira — [github.com/rodrigoferreira-ti](https://github.com/rodrigoferreira-ti)
