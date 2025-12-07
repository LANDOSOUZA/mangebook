Parte 2: Perguntas Práticas

1. POST /api/livros

Pergunta: O que acontece se eu tentar cadastrar um livro sem o campo titulo?Resposta: O Mongoose deve acusar erro de validação e a API retornar 400 Bad Request com uma mensagem informando que o campo é obrigatório.

Pergunta: O sistema aceita dois livros com o mesmo isbn ou há validação para evitar duplicidade?Resposta: Se o campo isbn estiver configurado como unique no modelo, o MongoDB/Mongoose não permitirá duplicidade. Nesse caso, a API deve retornar 409 Conflict informando que o ISBN já existe.

Pergunta: Se eu enviar um anoPublicacao inválido (ex.: texto em vez de número), o que acontece?Resposta: O Mongoose deve rejeitar o valor e a API retornar 400 Bad Request com mensagem de erro de tipo/validação.

2. GET /api/livros

Pergunta: A rota retorna todos os livros cadastrados corretamente?Resposta: Sim, deve retornar 200 OK com um array JSON contendo todos os livros cadastrados.

Pergunta: O que acontece se não houver nenhum livro no banco?Resposta: A resposta será 200 OK com um array vazio [], sem erro.

Pergunta: A resposta vem em formato JSON e com o status code correto (200)?Resposta: Sim, a resposta padrão é JSON e o status code deve ser 200 OK.

3. GET /api/livros/busca?titulo=...

Pergunta: A busca funciona mesmo se eu escrever o título em minúsculas ou parcialmente (ex.: “damas”)?Resposta: Sim, se a implementação usa new RegExp(titulo, "i"), a busca é case-insensitive e aceita partes do título.

Pergunta: O que acontece se eu buscar por um título inexistente?Resposta: A resposta será 200 OK com um array vazio [].

Pergunta: A resposta retorna um array vazio ou algum erro?Resposta: Retorna um array vazio [], não gera erro.

4. Validação geral da API

Pergunta: Os status codes estão sendo usados corretamente (201 para criação, 404 para não encontrado, 500 para erro interno)?Resposta: Sim, se implementado corretamente:

201 Created para criação bem-sucedida.

200 OK para leitura/busca.

404 Not Found quando recurso não existe.

500 Internal Server Error para falhas inesperadas.

Pergunta: As rotas seguem o padrão RESTful (uso de GET, POST, etc.)?Resposta: Sim, o padrão RESTful é seguido: POST para criar, GET para listar/buscar, PUT/DELETE podem ser adicionados para atualizar/excluir.

Pergunta: O servidor responde rápido e sem travamentos quando várias requisições são feitas em sequência?Resposta: Sim, pois o Node.js trabalha de forma assíncrona e orientada a eventos, garantindo boa performance mesmo sob múltiplas requisições.