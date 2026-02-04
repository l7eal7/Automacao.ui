/// <reference types="cypress" /> 


describe('funcionalidade: teste login', () => {

  beforeEach(() => {
 cy.visit('login.html')
  })

it('Deve fazer login com sucesso', () => {
    cy.get('#email').type('admin@biblioteca.com')
   cy.get('#password').type('admin123') 
  cy.get('#login-btn').click()
cy.get('#alert-container').should('contain', 'Login realizado com sucesso')
});


})