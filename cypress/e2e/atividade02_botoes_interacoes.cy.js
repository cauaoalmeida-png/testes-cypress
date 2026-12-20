/// <reference types="cypress" />

describe("Atividade 02: Testando Botões e Interações", () => {
    const baseUrl = "http://localhost:8080";

    beforeEach(() => {
        cy.exec("npx http-server /home/ubuntu/cypress_tests -p 8080 &");
        cy.visit(`${baseUrl}/frase_unica.html`);
    });

    afterEach(() => {
        cy.exec("kill $(lsof -t -i:8080)", { failOnNonZeroExit: false });
    });

    it("BTN-001: Deve alterar o texto após o primeiro clique no botão", () => {
        cy.get("#fraseExibida").should("contain", "Esta é a primeira frase apresentada.");
        cy.get("#btnTrocar").click();
        cy.get("#fraseExibida").should("contain", "A frase foi trocada com sucesso! O objetivo foi alcançado.");
    });

    it("BTN-002: Deve desabilitar o botão após a alteração do texto", () => {
        cy.get("#btnTrocar").should("not.be.disabled");
        cy.get("#btnTrocar").click();
        cy.get("#btnTrocar").should("be.disabled");
    });

    it("BTN-003: Deve alterar o texto do botão após a interação", () => {
        cy.get("#btnTrocar").should("contain", "Clique para Trocar");
        cy.get("#btnTrocar").click();
        cy.get("#btnTrocar").should("contain", "Frase já trocada");
    });

    it("BTN-004: Deve garantir que a troca de texto ocorra apenas uma vez", () => {
        cy.get("#fraseExibida").should("contain", "Esta é a primeira frase apresentada.");
        cy.get("#btnTrocar").click();
        cy.get("#fraseExibida").should("contain", "A frase foi trocada com sucesso! O objetivo foi alcançado.");
        cy.get("#btnTrocar").should("be.disabled"); // O botão deve estar desabilitado, impedindo novas trocas
    });

    it("BTN-005: Deve verificar o estado inicial do botão e do texto", () => {
        cy.get("#btnTrocar").should("not.be.disabled");
        cy.get("#btnTrocar").should("contain", "Clique para Trocar");
        cy.get("#fraseExibida").should("contain", "Esta é a primeira frase apresentada.");
    });
});
