//README.md

# 📚 Mange Book - Sistema de Gerenciamento de Biblioteca

Este repositório contém o desenvolvimento da atividade **Somativa - SENAI**, referente à disciplina **Desenvolvimento Backend** do curso de **Tecnólogo em Análise e Desenvolvimento de Sistemas**.

# Instalar dependências para iniciar o projeto

npm init -y
npm install express mongoose

# Rodar o servidor
node server.js

# Testar as rotas com Insomnia/Thunder Client:

POST http://localhost:3000/api/livros → adicionar livro

GET http://localhost:3000/api/livros → listar livros

GET http://localhost:3000/api/livros/busca?titulo=Harry → buscar por título


---

## 🎯 Objetivo
Criar uma aplicação web que permita aos funcionários da biblioteca gerenciar o acervo de livros de forma prática e eficiente.  
O sistema deve possibilitar:
- Adicionar novos livros
- Remover livros existentes
- Listar todos os livros disponíveis
- Buscar livros por título (com correspondência parcial)

---

## 🛠️ Tecnologias Utilizadas
- **Node.js** → Ambiente de execução JavaScript no servidor
- **Express** → Framework para criação da API RESTful
- **MongoDB** → Banco de dados NoSQL para armazenar os livros
- **Mongoose** → ODM para modelagem e interação com MongoDB
- **Insomnia/Postman** → Testes das rotas da API
- **Git/GitHub** → Versionamento e entrega do projeto

---

## 📖 Parte 1 – Perguntas Teóricas

### O que é Node.js?
Node.js é um ambiente de execução JavaScript baseado no motor V8 do Google Chrome.  
Ele é uma boa escolha para backend porque é **rápido, escalável e orientado a eventos**, permitindo lidar com múltiplas requisições simultâneas sem bloquear o servidor.

### O que é MongoDB e como difere de um banco relacional?
MongoDB é um banco de dados **NoSQL orientado a documentos**.  
Diferente dos bancos relacionais (que usam tabelas e colunas), o MongoDB armazena dados em **documentos JSON flexíveis**.  
**Vantagens:**
- Estrutura dinâmica (sem necessidade de esquema fixo)
- Escalabilidade horizontal
- Facilidade para lidar com grandes volumes de dados não estruturados

### Qual o propósito do Mongoose?
O Mongoose é uma biblioteca que facilita a interação entre Node.js e MongoDB.  
Ele permite definir **modelos e esquemas** para os documentos, garantindo consistência e simplificando operações como salvar, buscar e atualizar dados.

### Principais funcionalidades de uma API RESTful
- **CRUD** (Create, Read, Update, Delete)
- **Uso de métodos HTTP** (GET, POST, PUT, DELETE)
- **Respostas em JSON**
- **Rotas bem definidas e semânticas**  
Essas funcionalidades são importantes porque tornam a API **padronizada, escalável e fácil de integrar** com outras aplicações.

### Práticas de segurança em aplicações web
- Uso de **autenticação e autorização** (JWT, OAuth)
- **Validação de entradas** para evitar injeções de código
- **Criptografia de dados sensíveis**
- **Controle de acesso** às rotas
- **Boas práticas de versionamento e auditoria**

---

## 💻 Parte 2 – Implementação Prática

### a) Modelo de Dados (Mongoose)
```js
const mongoose = require("mongoose");

const livroSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  autor: { type: String, required: true },
  anoPublicacao: { type: Number, required: true },
  isbn: { type: String, required: true, unique: true }
});

const Livro = mongoose.model("Livro", livroSchema);
module.exports = Livro;


b) Rota POST – Adicionar Livro
js
router.post("/livros", async (req, res) => {
  try {
    const novoLivro = new Livro(req.body);
    await novoLivro.save();
    res.status(201).json(novoLivro);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


c) Rota GET – Listar Livros
js
router.get("/livros", async (req, res) => {
  try {
    const livros = await Livro.find();
    res.json(livros);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


d) Rota GET – Buscar Livro por Título
js
router.get("/livros/busca", async (req, res) => {
  try {
    const { titulo } = req.query;
    const livros = await Livro.find({ titulo: new RegExp(titulo, "i") });
    res.json(livros);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});