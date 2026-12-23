/**
 * Valida contratos e códigos de status HTTP (200, 401, 404 e 422) na API REST do OrangeHRM
 */

import accounts from '../../fixtures/accounts';

describe('Testes de API - OrangeHRM', () => {
  it('401 - Deve bloquear acesso a usuários sem autenticação', () => {
    cy.request({
      method: 'GET',
      url: '/web/index.php/api/v2/admin/users',
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });

  context('Endpoints autenticados', () => {
    beforeEach(() => {
      cy.loginSession(accounts.default.username, accounts.default.password);
    });

    it('200 - Deve listar usuários e validar contrato JSON', () => {
      cy.request({
        method: 'GET',
        url: '/web/index.php/api/v2/admin/users?limit=10&offset=0'
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('data').and.to.be.an('array');
        expect(response.body.data.length).to.be.greaterThan(0);
        expect(response.body.data[0]).to.have.all.keys(
          'id',
          'userName',
          'deleted',
          'status',
          'employee',
          'userRole'
        );
        expect(response.body).to.have.property('meta');
        expect(response.body.meta).to.have.property('total');
      });
    });

    it('404 - Deve retornar não encontrado para usuário inexistente', () => {
      cy.request({
        method: 'GET',
        url: '/web/index.php/api/v2/admin/users/999999',
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(404);
      });
    });

    it('422 - Deve retornar erro de validação ao enviar payload inválido no POST', () => {
      cy.request({
        method: 'POST',
        url: '/web/index.php/api/v2/admin/users',
        body: {},
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(422);
        expect(response.body).to.have.property('error');
      });
    });
  });
});
