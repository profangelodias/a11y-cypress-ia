const { defineConfig } = require("cypress");
const cucumber = require("cypress-cucumber-preprocessor").default;
const { OpenAI } = require("openai"); // 1. Adicionada a importação da OpenAI

module.exports = defineConfig({
    env: {
    URL_DO_PR: "https://angelofdiasg.tech/a11y-real",
  },
  e2e: {
    specPattern: "**/*.feature",
    setupNodeEvents(on, config) {
      // Mantém o seu preprocessor do BDD intacto
      on("file:preprocessor", cucumber());

      // 2. Adicionada a Task para rodar a chamada de rede no backend do Node
      on("task", {
        async auditarComOpenAI({ html }) {
          const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
          
          try {
            const response = await openai.chat.completions.create({
              model: "gpt-4o",
              messages: [
                {
                  role: "system",
                  content: "Atue como um auditor de acessibilidade WCAG 2.2 sênior. Analise o HTML recebido. Se encontrar violações críticas (como falta de semântica, baixo contraste, falta de alt), retorne [VIOLAÇÃO CRÍTICA] seguido da explicação. Se estiver totalmente acessível, retorne [ACESSÍVEL]."
                },
                {
                  role: "user",
                  content: html
                }
              ]
            });
            return response.choices[0].message.content;
          } catch (error) {
            console.error("❌ Erro na API da OpenAI:", error);
            return null;
          }
        }
      });

      return config; // 3. Retorno do config necessário quando se adiciona tasks
    },
  },
});