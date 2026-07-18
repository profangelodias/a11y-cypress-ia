Feature: Auditoria Dinâmica de Acessibilidade
  Como um QA garantindo a qualidade do Shift-Left
  Quero auditar o HTML renderizado na tela
  Para bloquear código que fira as diretrizes da WCAG 2.2

  Scenario: Auditar página do produto em tempo de execução
    Given que eu acesso a página principal do projeto
    When eu solicito a auditoria do conteúdo visível via OpenAI
    Then a inteligência artificial não deve relatar violações críticas