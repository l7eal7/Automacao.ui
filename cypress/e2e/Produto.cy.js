/// <reference types="cypress" /> 


describe('funcionalidade: pré cadastro', () => {

    beforeEach(() => {
        cy.visit('catalog.html')
    })

    it('teste de listagem busca e3 navegação de produtos', () => {
        cy.get(':nth-child(2) > .page-link').click()
      cy.contains('O Sol é Para Todos').click()
      cy.get('#add-to-cart-btn').click()
      cy.get('#alert-container').should('contain', 'Livro adicionado à cesta com sucesso!')    
        
    });


});