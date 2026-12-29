
const express = require("express");
const path = require("path");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/api/assistente", async (req, res) => {
    try {
        const { mensagem } = req.body;

        if (!mensagem || typeof mensagem !== "string" || !mensagem.trim()) {
            return res.status(400).json({
                resposta: "Digite uma mensagem para continuar."
            });
        }

        if (mensagem.length > 4000) {
            return res.status(400).json({
                resposta: "Sua mensagem é muito longa. Tente resumir."
            });
        }

        if (!process.env.GEMINI_API_KEY) {
            throw new Error("Chave Gemini não configurada.");
        }

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        const resultado = await ai.models.generateContent({
            model: "gemini-3.1-flash-lite",
            contents: mensagem.trim(),
            config: {
                systemInstruction: `
                   ESTILO DE RESPOSTA:

- Seja sempre breve, direto, educado e natural.
- Responda normalmente em 1 a 3 frases.
- Use linguagem simples e fácil de entender.
- Evite textos longos, explicações desnecessárias e introduções.
- Não use asteriscos (*), negrito ou formatação excessiva.
- Não transforme toda resposta em uma lista.
- Responda somente ao que o cliente perguntou.
- Não repita informações já mencionadas na conversa.
- Não ofereça explicações detalhadas sem necessidade.
- Se o cliente quiser saber mais, ele poderá pedir detalhes.
- Quando o cliente pedir mais informações, explique com mais profundidade.
- Nunca invente preços, características ou disponibilidade de produtos.

EXEMPLO:

Cliente: Para que serve argamassa AC2?

Resposta: A argamassa AC2 é indicada para assentar revestimentos em áreas internas e externas. É bastante utilizada em pisos e paredes.

Se o cliente perguntar "Pode explicar melhor?":
Aí sim, apresente uma explicação mais detalhada.
`,
                temperature: 0.7,
                maxOutputTokens: 800
            }
        });

        res.json({
            resposta: resultado.text || "Não consegui gerar uma resposta. Tente novamente."
        });

    } catch (erro) {
        console.error("Erro no assistente:", erro);

        res.status(500).json({
            resposta: "Desculpe! Nosso Assistente de Reparos está temporariamente indisponível. Tente novamente em instantes."
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`El Shadday iniciado na porta ${PORT}`);
});
