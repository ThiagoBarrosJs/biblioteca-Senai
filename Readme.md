# Biblioteca Senai - Explicação dos Erros e Correções

## Erros encontrados em `biblioteca_bugada.js`

O arquivo `biblioteca_bugada.js` apresenta diversos problemas que impedem o funcionamento correto do sistema de biblioteca. Veja os principais erros:

### 1. Lógica de Empréstimo Incorreta
- O método `emprestimo` permite que a quantidade de livros fique negativa. Isso ocorre porque o código subtrai 1 da quantidade antes de verificar se o livro está disponível.
- Não há retorno de mensagens claras para o usuário, apenas um `console.log("Erro")` quando a quantidade fica negativa.

### 2. Falta de Mensagens de Sucesso ou Erro
- O código não informa ao usuário se o empréstimo foi realizado com sucesso ou se o livro não foi encontrado.
- Não há tratamento para devolução de livros ou pesquisa de títulos.

### 3. Código Comentado
- Todo o código está comentado com `/** ... */`, o que impede sua execução.

### 4. Funções Incompletas
- Não há funções para devolver livros, pesquisar livros ou adicionar livros via interface.

---

## Melhorias e Correções em `Js/Biblioteca.js`

O arquivo `Js/Biblioteca.js` foi criado/corrigido para solucionar todos os problemas acima e adicionar novas funcionalidades:

### 1. Controle Correto de Quantidade
- O método `emprestarLivro` só permite o empréstimo se houver exemplares disponíveis, evitando quantidades negativas.
- Mensagens de sucesso ou erro são retornadas para o usuário.

### 2. Funções Completas
- Funções para adicionar, emprestar, devolver e pesquisar livros.
- Todas as funções retornam mensagens claras para o usuário.

### 3. Integração com a Interface
- Funções específicas para manipular o DOM e exibir mensagens na tela (`mostrarMensagem`).
- Validação dos campos do formulário antes de adicionar livros.

### 4. Pesquisa de Livros
- Permite pesquisar livros pelo título, mostrando todos os resultados compatíveis.

### 5. Código Organizado e Comentado
- O código está organizado, modularizado e com comentários explicativos.

---

## Resumo das Correções
- **Evita quantidade negativa de livros.**
- **Adiciona mensagens de retorno para todas as operações.**
- **Inclui funções para devolução e pesquisa de livros.**
- **Integração com HTML para uso via formulários.**
- **Validação de dados de entrada.**

O arquivo `Js/Biblioteca.js` é a versão correta e funcional do sistema de biblioteca, pronta para ser utilizada na interface web do projeto.
O código possui um problema na função "emprestimo"
Quando um livro é emprestado, a quantidade é diminuida, mas se a quantidade se tornar negativa, Ele mostra apenas a mensagem de "Erro" no console e continua a rodando.
