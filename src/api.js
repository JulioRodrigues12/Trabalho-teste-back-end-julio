const express = require("express");
const app = express();
app.use(express.json());
const { bankService } = require("./bankService.js");

app.post('/transfer', (req, res) => {
    try {
        const { from, to, amount } = req.body;

        if (from == null || to == null || amount == null) {
            return res.status(400).json({ error: "Dados incompletos" });
        }

        const result = bankService.transfer(from, to, amount);
        return res.status(200).json(result);

    } catch (error) {

        if (error.message === "Usuário não encontrado") {
            return res.status(400).json({ error: error.message });
        }

        if (error.message === "Valor inválido") {
            return res.status(400).json({ error: error.message });
        }

        if (error.message === "Saldo insuficiente") {
            return res.status(400).json({ error: error.message });
        }

        return res.status(500).json({ error: "Erro interno no servidor" });
    }
});

module.exports = app;
