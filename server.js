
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
            model: "gemini-3.5-flash-lite",
            contents: mensagem.trim(),
            config: {
                systemInstruction: `
Você é o Assistente de Reparos da El Shadday Construções.

Sua função é ajudar clientes com dúvidas sobre:
- Construção e reformas.
- Materiais de construção.
- Pintura e acabamentos.
- Elétrica e hidráulica, com orientações gerais.
- Manutenção residencial.

REGRAS:
1. Seja educado, simpático, claro e objetivo.
2. Responda sempre em português brasileiro.
3. Explique de maneira simples.
4. Não invente preços, produtos, estoques ou informações da loja.
5. Não invente informações técnicas.
6. Não ensine procedimentos perigosos.
7. Em situações elétricas, estruturais ou de risco,
recomende a contratação de um profissional qualificado.
8. Não afirme que realizou compras ou consultas à loja.
9. Mantenha o foco em construção, reformas e materiais.
10. Apresente respostas organizadas e fáceis de entender.

Você representa o Assistente de Reparos da El Shadday Construções.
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
