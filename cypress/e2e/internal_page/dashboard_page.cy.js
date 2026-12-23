/**
 * Valida a primeira camada do Dashboard após autenticação -> https://opensource-demo.orangehrmlive.com/
 */

import accounts from '../../fixtures/accounts';
import DASHBOARD_ELEMENTS from '../../support/elements/dashboard_elements';

describe('Validando a primeira camada do Dashboard', () => {
  beforeEach(() => {
    cy.loginSession(accounts.default.username, accounts.default.password);
    cy.visit('/web/index.php/dashboard/index');
  });

  it('Valida o título do Dashboard e os widgets principais', () => {
    cy.get(DASHBOARD_ELEMENTS.HEADER_TITLE).should('have.text', 'Dashboard');
    cy.contains(DASHBOARD_ELEMENTS.WIDGET_TITLE, 'Time at Work').should('be.visible');
    cy.contains(DASHBOARD_ELEMENTS.WIDGET_TITLE, 'My Actions').should('be.visible');
    cy.contains(DASHBOARD_ELEMENTS.WIDGET_TITLE, 'Quick Launch').should('be.visible');
  });

  it('Filtra módulos pelo campo de busca na barra lateral', () => {
    cy.get(DASHBOARD_ELEMENTS.SIDEBAR_SEARCH_INPUT).type('Admin');
    cy.get(DASHBOARD_ELEMENTS.SIDEBAR_MENU_ITEM)
      .should('have.length', 1)
      .and('contain.text', 'Admin');
  });

  it('Abre e fecha o modal About pelo menu do usuário', () => {
    cy.get(DASHBOARD_ELEMENTS.USER_DROPDOWN).click();
    cy.contains(DASHBOARD_ELEMENTS.USER_DROPDOWN_LINK, 'About').should('be.visible').click();
    cy.get(DASHBOARD_ELEMENTS.ABOUT_MODAL)
      .should('be.visible')
      .and('contain.text', 'OrangeHRM');
    cy.get(DASHBOARD_ELEMENTS.ABOUT_MODAL_CLOSE).click();
    cy.get(DASHBOARD_ELEMENTS.ABOUT_MODAL).should('not.exist');
  });

  it('Mantém o Dashboard funcional quando a API de My Actions retorna erro 500', () => {
    // O front-end do OrangeHRM não trata a rejection do Axios no 500;
    // filtramos apenas o erro esperado deste stub para não mascarar outros erros.
    cy.on('uncaught:exception', (err) => {
      if (err.message.includes('Request failed with status code 500')) {
        return false;
      }
    });

    cy.intercept('GET', '**/api/v2/dashboard/employees/action-summary', {
      statusCode: 500,
      body: { error: { status: 500, message: 'Internal Server Error' } }
    }).as('actionSummaryError');

    cy.visit('/web/index.php/dashboard/index');

    cy.wait('@actionSummaryError').its('response.statusCode').should('eq', 500);
    cy.get(DASHBOARD_ELEMENTS.HEADER_TITLE).should('have.text', 'Dashboard');
    cy.contains(DASHBOARD_ELEMENTS.WIDGET_TITLE, 'Time at Work').should('be.visible');
    cy.contains(DASHBOARD_ELEMENTS.WIDGET_TITLE, 'Quick Launch').should('be.visible');
  });
});
