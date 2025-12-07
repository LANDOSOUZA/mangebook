1. O que é Node.js e por que ele é uma boa escolha para o desenvolvimento do backend de uma aplicação web?
Node.js é um ambiente de execução JavaScript baseado no motor V8 do Google Chrome.

Ele permite rodar JavaScript no servidor, fora do navegador.

É uma boa escolha porque:

É rápido e eficiente graças ao modelo assíncrono e orientado a eventos.

Possui um ecossistema rico de pacotes via npm.

Facilita a criação de APIs escaláveis e aplicações em tempo real.

2. Explique o que é o MongoDB e como ele difere de um banco de dados relacional. Quais são as vantagens de usar MongoDB para o gerenciamento de dados da biblioteca?
MongoDB é um banco de dados NoSQL orientado a documentos, que armazena dados em formato JSON/BSON.

Diferenças em relação a bancos relacionais:

Não usa tabelas e colunas, mas sim coleções e documentos.

É flexível: não exige esquema fixo, permitindo adicionar campos novos facilmente.

Vantagens para uma biblioteca:

Permite armazenar informações de livros com diferentes atributos sem complicação.

Escalabilidade horizontal (suporta grandes volumes de dados).

Consultas rápidas e suporte a índices para busca eficiente.

3. Descreva o propósito do Mongoose no desenvolvimento de uma aplicação com MongoDB. Como ele facilita a interação com o banco de dados?
Mongoose é uma biblioteca ODM (Object Data Modeling) para Node.js..

Ele facilita a interação com o MongoDB porque:

Permite definir modelos e esquemas para os documentos.

Oferece validação automática dos dados antes de salvar.

Simplifica operações como find, save, update com uma sintaxe clara.

Em resumo: Mongoose cria uma camada de abstração que deixa o código mais organizado e seguro.

4. Quais são as principais funcionalidades que uma API RESTful deve oferecer? Por que essas funcionalidades são importantes para o sistema de gerenciamento de biblioteca?
Principais funcionalidades:

CRUD: Create, Read, Update, Delete.

Rotas bem definidas e uso correto dos métodos HTTP (GET, POST, PUT, DELETE).

Respostas em JSON para facilitar integração.

Status codes HTTP adequados (200, 201, 404, 500).

Importância para a biblioteca:

Permite cadastrar, listar, atualizar e excluir livros de forma padronizada.

Facilita integração com frontends ou outros sistemas.

Garante consistência e previsibilidade no uso da API.

5. Quais práticas você deve seguir para garantir a segurança de uma aplicação web que manipula dados sensíveis, como informações sobre livros e usuários?
Usar validação de entrada para evitar injeções de código.

Implementar autenticação e autorização (ex.: JWT, OAuth).

Proteger contra ataques comuns (SQL/NoSQL Injection, XSS, CSRF).

Usar HTTPS para criptografar a comunicação.

Configurar limites de requisição (rate limiting) para evitar abusos.

Manter dependências atualizadas e aplicar patches de segurança.
