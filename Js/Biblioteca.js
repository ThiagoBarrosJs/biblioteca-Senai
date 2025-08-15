

let livros = [];

// Adiciona um novo livro à biblioteca, evitando títulos duplicados
function adicionarLivro(titulo, autor, quantidade) {
  if (!titulo || !autor || quantidade <= 0 || isNaN(quantidade)) {
    return "Preencha todos os campos corretamente.";
  }
  // Verifica se já existe um livro com o mesmo título
  const existe = livros.some(livro => livro.titulo.toLowerCase() === titulo.toLowerCase());
  if (existe) {
    return `Erro: Já existe um livro com o título "${titulo}".`;
  }
  const livro = { titulo, autor, quantidade };
  livros.push(livro);
  return `Livro "${titulo}" adicionado com sucesso.`;
}

// Empresta o livro
function emprestarLivro(titulo) {
  for (let livro of livros) {
    if (livro.titulo.toLowerCase() === titulo.toLowerCase()) {
      if (livro.quantidade > 0) {
        livro.quantidade -= 1;
        return `Livro "${livro.titulo}" emprestado com sucesso.`;
      } else {
        return `Erro: Livro "${livro.titulo}" está indisponível.`;
      }
    }
  }
  return `Erro: Livro "${titulo}" não encontrado.`;
}

// Devolve um livro e aumenta a quantidade
function devolverLivro(titulo) {
  for (let livro of livros) {
    if (livro.titulo.toLowerCase() === titulo.toLowerCase()) {
      livro.quantidade += 1;
      return `Livro "${livro.titulo}" devolvido com sucesso.`;
    }
  }
  return `Erro: Livro "${titulo}" não encontrado.`;
}

// Pesquisa livros pelo título
function pesquisarLivro(titulo) {
  const resultados = livros.filter(livro =>
    livro.titulo.toLowerCase().includes(titulo.toLowerCase())
  );
  if (resultados.length > 0) {
    return resultados.map(livro =>
      `${livro.titulo} — ${livro.autor} (Disponíveis: ${livro.quantidade})`
    ).join("<br>");
  } else {
    return `Nenhum livro encontrado com o título "${titulo}".`;
  }
}

// Função para exibir mensagens na tela
function mostrarMensagem(texto) {
  const saida = document.getElementById("saida");
  saida.innerHTML = texto;
}

// Função para adicionar via formulário
function adicionarLivroNaLista() {
  const titulo = document.getElementById("tituloAdd").value.trim();
  const autor = document.getElementById("autorAdd").value.trim();
  const quantidade = parseInt(document.getElementById("quantidadeAdd").value);
  const mensagem = adicionarLivro(titulo, autor, quantidade);
  mostrarMensagem(mensagem);
}

// Função para emprestar livro via formulário
function emprestarLivroDaLista() {
  const titulo = document.getElementById("tituloEmprestar").value.trim();
  const mensagem = emprestarLivro(titulo);
  mostrarMensagem(mensagem);
}

// Função para devolver livro via formulário
function devolverLivroParaLista() {
  const titulo = document.getElementById("tituloDevolver").value.trim();
  const mensagem = devolverLivro(titulo);
  mostrarMensagem(mensagem);
}

// Função para pesquisar livro via formulário
function pesquisarLivroNaLista() {
  const titulo = document.getElementById("tituloPesquisar").value.trim();
  const resultado = pesquisarLivro(titulo);
  mostrarMensagem(resultado);
}