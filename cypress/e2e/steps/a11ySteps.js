/// <reference types="cypress" />

import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

let relatorioA11y = "";

Given("que eu acesso a página principal do projeto", () => {
  //Local
  //cy.visit("https://angelofdiasg.tech/a11y-bug"); 
  //Remoto
  cy.visit(Cypress.env('URL_DO_PR'));
});

When("eu solicito a auditoria do conteúdo visível via OpenAI", () => {
  cy.get("body").then(($body) => {
    const htmlExtraido = $body.html();

    // Chama a Task do Node.js passando o HTML capturado
    cy.task("auditarComOpenAI", { html: htmlExtraido }).then((resposta) => {
      cy.log(resposta); // Imprime o laudo da IA no painel do Cypress
      relatorioA11y = resposta;
    });
  });
});

Then("a inteligência artificial não deve relatar violações críticas", () => {
  // O teste falha automaticamente se a string "[VIOLAÇÃO CRÍTICA]" estiver no laudo
  expect(relatorioA11y).to.not.include("[VIOLAÇÃO CRÍTICA]");
});