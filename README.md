# Testes Automatizados com Cypress

Atividades de testes end-to-end feitas no curso técnico do SENAI. Um conjunto de páginas HTML simples foi criado e testado com Cypress.

## O que é testado
| Atividade | Arquivo | Foco |
|---|---|---|
| 01 | `atividade01_navegacao.cy.js` | Navegação entre páginas (início, sobre, produtos, contato) |
| 02 | `atividade02_botoes_interacoes.cy.js` | Cliques em botões e interações |
| 03 | `atividade03_campo_texto.cy.js` | Digitação e validação em campos de texto |
| 04 | `atividade04_botoes_dinamicos.cy.js` | Botões que mudam de estado dinamicamente |

## Como rodar
1. Sirva as páginas na porta 8080: `npx http-server . -p 8080`
2. Em outro terminal: `npx cypress open`
3. Escolha os testes da pasta `cypress/e2e`
