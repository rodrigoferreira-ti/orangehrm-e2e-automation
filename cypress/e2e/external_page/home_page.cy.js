/**
 * Valida diversos elementos da home page do site -> https://opensource-demo.orangehrmlive.com/
 */



import home_links from '../../fixtures/home_links'; // Verificação dos links da home Page do site -> https://opensource-demo.orangehrmlive.com/
import accounts from '../../fixtures/accounts'; // Acesso as contas de login para realizar os testes de login e senha.
import HOME_ELEMENTS from '../../support/elements/home_elements'; // Elementos da home page do site -> https://opensource-demo.orangehrmlive.com/

describe('Acessando o site da OrangeHRM', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Valida o link do Reset Password', () => {
    cy.get(HOME_ELEMENTS.FORGOT_PASSWORD_LINK).click();
    cy.url().should('include', '/web/index.php/auth/requestPasswordResetCode');
  });

  it('Valida a url dos créditos do site', () => {
    cy.get(HOME_ELEMENTS.CREDITS_LINK)
      .should('have.attr', 'href', `${home_links.creditos}`)
      .and('have.attr', 'target', '_blank');
  });

  it('Valida a url dos links das redes sociais', () => {
    const urls = [home_links.linkedin, home_links.facebook, home_links.twitter, home_links.youtube];
    cy.get(HOME_ELEMENTS.SOCIAL_MEDIA_LINKS).each((a, i) => {
      expect(a.prop('href')).to.equal(urls[i]);
    });
  });

  it('Verifica a resposta de mensagem de login inválido', () => {
    cy.login(accounts.invalid.username, accounts.invalid.password);
    cy.get(HOME_ELEMENTS.ERROR_MESSAGE).should('have.text', 'Invalid credentials');
  });

  it('Efetuar o login com sucesso e voltar a tela principal', () => {
    cy.login(accounts.default.username, accounts.default.password);
    cy.url().should('include', '/web/index.php/dashboard/index');
    cy.get(HOME_ELEMENTS.LOGIN_ELEMENTS.userDropdown).click();
    cy.get(HOME_ELEMENTS.LOGIN_ELEMENTS.logoutLink).should('be.visible').click();
    cy.url().should('include', '/web/index.php/auth/login');
  });
});


