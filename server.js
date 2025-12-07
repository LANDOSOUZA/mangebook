// server.js
const express = require("express");
const mongoose = require("mongoose");
const livrosRoutes = require("./routes/livros");

const app = express();
const PORT = 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Conexão com MongoDB (sem opções antigas)
mongoose.connect("mongodb://localhost:27017/biblioteca")
  .then(() => console.log("✅ Conectado ao MongoDB"))
  .catch(err => console.error("❌ Erro ao conectar ao MongoDB:", err));

// Rotas
app.use("/api", livrosRoutes);

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
