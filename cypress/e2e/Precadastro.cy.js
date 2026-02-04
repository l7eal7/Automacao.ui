/// <reference types="cypress" /> 


describe('funcionalidade: pré cadastro', () => {

    beforeEach(() => {
        cy.visit('register.html')
    })

    it.only('Deve fazer o cadastro com sucesso', () => {
        cy.get('#name').type('Ulisses Araujo')
        cy.get('#email').type('Ulisses.araujo@Ebac.com')
        cy.get('#phone').type('11999999999')
        cy.get('#password').type('senha1234')
        cy.get('#confirm-password').type('senha1234')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        cy.get('#alert-container').should('contain', 'Cadastro realizado com sucesso')

    });




    });