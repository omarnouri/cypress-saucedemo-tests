describe('Test de connexion SauceDemo', () => {
  it('se connecte avec succès', () => {
    cy.visit('https://www.saucedemo.com/')
    
    // Remplir le formulaire
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    
    // Cliquer sur le bouton
    cy.get('[data-test="login-button"]').click()
    
    // Vérifier la connexion réussie
    cy.url().should('include', '/inventory.html')
    cy.get('.inventory_list').should('be.visible')
  })
})