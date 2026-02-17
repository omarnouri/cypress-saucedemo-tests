describe('🚀 Suite complète de tests SauceDemo', () => {

  // Avant chaque test, on visite le site
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('✅ TEST 1 : Connexion réussie', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    
    cy.url().should('include', '/inventory.html')
    cy.get('.inventory_list').should('be.visible')
    cy.get('.app_logo').should('have.text', 'Swag Labs')
  })

  it('❌ TEST 2 : Connexion avec mauvais mot de passe', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('wrong_password')
    cy.get('[data-test="login-button"]').click()
    
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username and password do not match')
  })

  it('🔒 TEST 3 : Utilisateur bloqué (locked_out_user)', () => {
    cy.get('[data-test="username"]').type('locked_out_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'locked out')
  })

  it('🧪 TEST 4 : Utilisateur avec problèmes (problem_user)', () => {
    cy.get('[data-test="username"]').type('problem_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    
    cy.url().should('include', '/inventory.html')
    // Vérifier que les images sont toutes identiques (bug connu)
    cy.get('img.inventory_item_img').should('have.length', 6)
  })

  it('🛒 TEST 5 : Ajout au panier', () => {
    // Se connecter
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    
    // Ajouter un produit
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    
    // Vérifier le compteur du panier
    cy.get('.shopping_cart_badge').should('have.text', '1')
    
    // Ouvrir le panier
    cy.get('.shopping_cart_link').click()
    
    // Vérifier que le produit est dans le panier
    cy.url().should('include', '/cart.html')
    cy.get('.cart_item').should('have.length', 1)
    cy.get('.inventory_item_name').should('have.text', 'Sauce Labs Backpack')
  })
})