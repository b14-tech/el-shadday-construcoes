
const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/api/assistente", async (req, res) => {
    try {
        const { mensagem } = req.body;

        if (!mensagem || typeof mensagem !== "string") {
            return res.status(400).json({
                resposta: "Envie uma mensagem válida."
            });
        }

        const resposta = await fetch("http://127.0.0.1:11434/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama3.2:3b",
                stream: false,
                messages: [
                    {
                        role: "system",
                        content: `
Você é o Assistente de Reparos da El Shadday Construções.
Ajude clientes com dúvidas sobre construção, reformas e materiais.
Seja educado, claro e objetivo.
Não invente preços, produtos ou informações técnicas.
Não ensine procedimentos perigosos.
Em situações elétricas, estruturais ou de risco,
recomende um profissional qualificado.
Para cálculos, apresente as informações necessárias
e não invente medidas ou características dos materiais.
`
                    },
                    {
                        role: "user",
                        content: mensagem
                    }
                ]
            })
        });

        if (!resposta.ok) {
            throw new Error("Falha na comunicação com Ollama.");
        }

        const dados = await resposta.json();

        res.json({
            resposta: dados.message.content
        });

    } catch (erro) {
        console.error("Erro no assistente:", erro);

        res.status(500).json({
            resposta: "Não foi possível responder agora. Tente novamente."
        });
    }
});

app.listen(PORT, () => {
    console.log(`El Shadday iniciado em http://localhost:${PORT}`);
});
