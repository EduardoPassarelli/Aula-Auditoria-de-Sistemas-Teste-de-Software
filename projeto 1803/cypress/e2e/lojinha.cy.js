describe('Testes Lojinha', () => {
    it('Acessar o site e fazer login', () => {
        //acessar o site
       cy.visit('http://165.227.93.41/lojinha-web/v2/') 

       cy.get('#usuario').click({force: true}).type('admin');

       cy.get('#senha').click({force: true}).type('admin');

       cy.get('button[type="submit"]').click();
       cy.contains('Lojinha').should('be.visible');
       cy.screenshot(); 
    });
});