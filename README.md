# 📚 Mange Book - Sistema de Gerenciamento de Biblioteca

Este repositório contém o desenvolvimento da atividade **Somativa - SENAI**, referente à disciplina **Desenvolvimento Backend** do curso de **Tecnólogo em Análise e Desenvolvimento de Sistemas**.

---

## 🚀 Como rodar o projeto

### Instalar dependências
```bash
npm install


Rodar o servidor
bash
node server.js
Testar as rotas
POST http://localhost:3000/api/livros → adicionar livro

GET http://localhost:3000/api/livros → listar livros

GET http://localhost:3000/api/livros/busca?titulo=Harry → buscar por título

🎯 Objetivo
Gerenciar o acervo de livros da biblioteca de forma prática e eficiente:

Adicionar novos livros

Remover livros existentes

Listar todos os livros disponíveis

Buscar livros por título (com correspondência parcial)

🛠️ Tecnologias Utilizadas
Node.js → Ambiente de execução JavaScript no servidor

Express → Framework para criação da API RESTful

MongoDB → Banco de dados NoSQL para armazenar os livros

Mongoose → ODM para modelagem e interação com MongoDB

Insomnia/Postman → Testes das rotas da API

Git/GitHub → Versionamento e entrega do projeto

📑 Documentos Complementares
TEORIA.md → Parte 1: Perguntas Teóricas

PRATICA.md → Parte 2: Perguntas Práticas

TESTES.md e pasta prints → Evidências dos testes realizados no Insomnia