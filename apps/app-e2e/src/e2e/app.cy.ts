import { getGreeting } from '../support/app.po';

describe('app', () => {
  it('should display welcome message', () => {
    cy.visit('/');
    getGreeting().contains('Bienvenido');
  });
});
