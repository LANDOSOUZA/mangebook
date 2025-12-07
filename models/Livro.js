// models/Livro.js
const mongoose = require("mongoose");

const livroSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  autor: { type: String, required: true },
  anoPublicacao: { type: Number, required: true },
  isbn: { type: String, required: true, unique: true }
});

const Livro = mongoose.model("Livro", livroSchema);
module.exports = Livro;
