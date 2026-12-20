/// <reference types="cypress" />

describe("Atividade 04: Testando Botões Dinâmicos e Alteração de Conteúdo", () => {
    const baseUrl = "http://localhost:8080";

    beforeEach(() => {
        cy.exec("npx http-server /home/ubuntu/cypress_tests -p 8080 &");
        cy.visit(`${baseUrl}/botoes_dinamicos.html`);
    });

    afterEach(() => {
        cy.exec("kill $(lsof -t -i:8080)", { failOnNonZeroExit: false });
    });

    it("DYN-001: Deve alterar o conteúdo ao clicar no Botão A", () => {
        cy.get("#conteudoExibido").should("contain", "Este é o conteúdo inicial da página.");
        cy.get("#btnConteudoA").click();
        cy.get("#conteudoExibido").should("contain", "Você clicou no Botão A. Este é o conteúdo exclusivo do Botão A.");
    });

    it("DYN-002: Deve alterar o conteúdo ao clicar no Botão B", () => {
        cy.get("#conteudoExibido").should("contain", "Este é o conteúdo inicial da página.");
        cy.get("#btnConteudoB").click();
        cy.get("#conteudoExibido").should("contain", "O Botão B foi ativado! Agora você está vendo o conteúdo relacionado a ele.");
    });

    it("DYN-003: Deve verificar a alternância entre conteúdos ao clicar em diferentes botões", () => {
        cy.get("#btnConteudoA").click();
        cy.get("#conteudoExibido").should("contain", "Você clicou no Botão A.");

        cy.get("#btnConteudoB").click();
        cy.get("#conteudoExibido").should("contain", "O Botão B foi ativado!");

        cy.get("#btnConteudoA").click();
        cy.get("#conteudoExibido").should("contain", "Você clicou no Botão A.");
    });

    it("DYN-004: Deve verificar se a URL não muda após a interação com os botões", () => {
        cy.url().then((initialUrl) => {
            cy.get("#btnConteudoA").click();
            cy.url().should("eq", initialUrl);

            cy.get("#btnConteudoB").click();
            cy.url().should("eq", initialUrl);
        });
    });

    it("DYN-005: Deve verificar o estado inicial do conteúdo dinâmico", () => {
        cy.get("#conteudoExibido").should("contain", "Este é o conteúdo inicial da página.");
    });
});
