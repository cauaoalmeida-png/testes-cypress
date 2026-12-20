/// <reference types="cypress" />

describe("Atividade 03: Interagindo com um Campo de Texto", () => {
    const baseUrl = "http://localhost:8080";

    beforeEach(() => {
        cy.exec("npx http-server /home/ubuntu/cypress_tests -p 8080 &");
        cy.visit(`${baseUrl}/campo_texto.html`);
    });

    afterEach(() => {
        cy.exec("kill $(lsof -t -i:8080)", { failOnNonZeroExit: false });
    });

    it("TXT-001: Deve preencher campo de texto com caracteres alfanuméricos válidos", () => {
        cy.get("#campoTexto").type("Teste123");
        cy.get("#btnExibir").click();
        cy.get("#valorDigitado").should("contain", "Valor digitado: Teste123");
    });

    it("TXT-002: Deve preencher campo de texto com caracteres especiais", () => {
        cy.get("#campoTexto").type("!@#$%^&*");
        cy.get("#btnExibir").click();
        cy.get("#valorDigitado").should("contain", "Valor digitado: !@#$%^&*");
    });

    it("TXT-003: Deve preencher campo de texto com valor vazio", () => {
        cy.get("#campoTexto").clear();
        cy.get("#btnExibir").click();
        cy.get("#valorDigitado").should("contain", "Valor digitado: ");
    });

    it("TXT-004: Deve preencher campo de texto com limite máximo de caracteres", () => {
        cy.get("#campoTexto").type("abcdefghijk"); // 11 caracteres
        cy.get("#campoTexto").should("have.value", "abcdefghij"); // Deve aceitar apenas 10
        cy.get("#btnExibir").click();
        cy.get("#valorDigitado").should("contain", "Valor digitado: abcdefghij");
    });

    it("TXT-005: Deve verificar o placeholder do campo de texto", () => {
        cy.get("#campoTexto").should("have.attr", "placeholder", "Digite algo aqui");
    });
});
