/// <reference types="cypress" />

describe('Atividade 01: Testando a Navegação entre Páginas', () => {
    const baseUrl = 'http://localhost:8080'; // Assumindo que o servidor web está rodando na porta 8080

    beforeEach(() => {
        // Inicia o servidor web estático para servir os arquivos HTML
        cy.exec('npx http-server /home/ubuntu/cypress_tests -p 8080 &', { failOnNonZeroExit: false });
        cy.visit(`${baseUrl}/index.html`);
    });

    afterEach(() => {
        // Mata o processo do servidor web estático
        cy.exec('kill $(lsof -t -i:8080)', { failOnNonZeroExit: false });
    });

    it('NAV-001: Deve navegar para a página inicial a partir de uma página secundária', () => {
        cy.visit(`${baseUrl}/about.html`);
        cy.get('#nav-home').click();
        cy.url().should('eq', `${baseUrl}/index.html`);
        cy.contains('h1', 'Bem-vindo à Página Inicial').should('be.visible');
    });

    it('NAV-002: Deve navegar para uma página de detalhes de produto', () => {
        cy.visit(`${baseUrl}/products.html`);
        cy.get('#product-1').click();
        cy.url().should('include', '/product-detail.html?id=1');
        cy.contains('h1', 'Detalhes do Produto').should('be.visible');
    });

    it('NAV-003: Deve navegar para uma página de contato', () => {
        cy.get('#nav-contact').click();
        cy.url().should('eq', `${baseUrl}/contact.html`);
        cy.contains('h1', 'Página de Contato').should('be.visible');
    });

    it('NAV-004: Deve verificar a navegação usando o botão "Voltar" do navegador', () => {
        cy.visit(`${baseUrl}/about.html`);
        cy.get('#nav-products').click();
        cy.url().should('eq', `${baseUrl}/products.html`);
        cy.go('back');
        cy.url().should('eq', `${baseUrl}/about.html`);
        cy.contains('h1', 'Sobre Nós').should('be.visible');
    });

    it('NAV-005: Deve verificar navegação para uma página inexistente (erro 404)', () => {
        cy.visit(`${baseUrl}/pagina-inexistente.html`, { failOnStatusCode: false });
        cy.url().should('include', '/pagina-inexistente.html');
        // Como não temos uma página 404 customizada, verificamos o status code
        cy.request({ url: `${baseUrl}/pagina-inexistente.html`, failOnStatusCode: false }).its('status').should('eq', 404);
    });
});
