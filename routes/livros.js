// routes/livros.js
const express = require("express");
const router = express.Router();
const Livro = require("../models/Livro");

// b) Rota POST – Adicionar Livro
router.post("/livros", async (req, res) => {
  try {
    const novoLivro = new Livro(req.body);
    await novoLivro.save();
    res.status(201).json(novoLivro);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// c) Rota GET – Listar Livros
router.get("/livros", async (req, res) => {
  try {
    const livros = await Livro.find();
    res.json(livros);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// d) Rota GET – Buscar Livro por Título
router.get("/livros/busca", async (req, res) => {
  try {
    const { titulo } = req.query;
    const livros = await Livro.find({ titulo: new RegExp(titulo, "i") });
    res.json(livros);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
