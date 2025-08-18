/**
 * @fileoverview Sistema de Biblioteca Senai
 * Permite adicionar, emprestar, devolver e pesquisar livros.
 * Inclui listagem dinâmica em tabela.
 */

let bibliotecaLivros = [];

/**
 * Adiciona um livro à lista de livros.
 * Se já existir, soma à quantidade.
 * @param {string} titulo - O título do livro.
 * @param {string} autor - O autor do livro.
 * @param {number} quantidade - A quantidade de exemplares disponíveis.
 * @throws {Error} Se os parâmetros forem inválidos.
 */
function adicionarLivro(titulo, autor, quantidade) {
  if (!titulo || !autor || isNaN(quantidade) || quantidade <= 0) {
    throw new Error(" Dados inválidos ao adicionar livro.");
  }

  const existente = bibliotecaLivros.find(
    (l) => l.titulo.toLowerCase() === titulo.toLowerCase()
  );

  if (existente) {
    existente.quantidade += quantidade;
  } else {
    bibliotecaLivros.push({ titulo, autor, quantidade });
  }
}

/**
 * Realiza o empréstimo de um livro (diminui a quantidade disponível).
 * @param {string} titulo - O título do livro.
 * @returns {string} Mensagem de status do empréstimo.
 */
function emprestarLivro(titulo) {
  const livro = bibliotecaLivros.find(
    (l) => l.titulo.toLowerCase() === titulo.toLowerCase()
  );

  if (!livro) throw new Error(` Livro "${titulo}" não encontrado.`);

  if (livro.quantidade <= 0) {
    throw new Error(` Livro "${livro.titulo}" está indisponível.`);
  }

  livro.quantidade--;
  return ` Livro "${livro.titulo}" emprestado com sucesso.`;
}

/**
 * Devolve um livro emprestado (aumenta a quantidade disponível).
 * @param {string} titulo - O título do livro.
 * @returns {string} Mensagem de status da devolução.
 */
function devolverLivro(titulo) {
  const livro = bibliotecaLivros.find(
    (l) => l.titulo.toLowerCase() === titulo.toLowerCase()
  );

  if (!livro) throw new Error(` Livro "${titulo}" não encontrado para devolução.`);

  livro.quantidade++;
  return ` Livro "${livro.titulo}" devolvido com sucesso.`;
}

/**
 * Retorna uma tabela HTML com todos os livros disponíveis.
 * @returns {string} HTML da tabela de livros.
 */
function listarLivrosDisponiveis() {
  if (bibliotecaLivros.length === 0) {
    return "<p> Nenhum livro cadastrado.</p>";
  }

  let tabela = `
    <table>
      <tr>
        <th>Título</th>
        <th>Autor</th>
        <th>Disponíveis</th>
      </tr>
  `;

  for (const livro of bibliotecaLivros) {
    tabela += `
      <tr>
        <td>${livro.titulo}</td>
        <td>${livro.autor}</td>
        <td>${livro.quantidade}</td>
      </tr>
    `;
  }
  tabela += "</table>";
  return tabela;
}

//  Direto no HTML 

function adicionarLivroNaLista() {
  try {
    const titulo = document.getElementById("tituloAdd").value.trim();
    const autor = document.getElementById("autorAdd").value.trim();
    const quantidade = parseInt(document.getElementById("quantidadeAdd").value);

    if (!titulo || !autor || isNaN(quantidade) || quantidade <= 0) {
      alert("Preencha todos os campos corretamente!");
      return;
    }

    adicionarLivro(titulo, autor, quantidade);
    document.getElementById("saida").innerHTML = listarLivrosDisponiveis();

    // limpa os campos depois de adicionar
    document.getElementById("tituloAdd").value = "";
    document.getElementById("autorAdd").value = "";
    document.getElementById("quantidadeAdd").value = "";
  } catch (error) {
    console.error("Erro ao adicionar livro:", error);
    alert("Ocorreu um erro ao adicionar o livro.");
  }
}

function emprestarLivroDaLista() {
  try {
    const titulo = document.getElementById("tituloEmprestar").value.trim();
    const msg = emprestarLivro(titulo);
    document.getElementById("saida").innerHTML =
      msg + "<br>" + listarLivrosDisponiveis();

    document.getElementById("tituloEmprestar").value = "";
  } catch (error) {
    document.getElementById("saida").innerHTML = error.message;
  }
}

function devolverLivroParaLista() {
  try {
    const titulo = document.getElementById("tituloDevolver").value.trim();
    const msg = devolverLivro(titulo);
    document.getElementById("saida").innerHTML =
      msg + "<br>" + listarLivrosDisponiveis();

    document.getElementById("tituloDevolver").value = "";
  } catch (error) {
    document.getElementById("saida").innerHTML = error.message;
  }
}

function pesquisarLivroNaLista() {
  try {
    const titulo = document.getElementById("tituloPesquisar").value.trim();
    const livro = bibliotecaLivros.find(
      (l) => l.titulo.toLowerCase() === titulo.toLowerCase()
    );

    if (!livro) throw new Error(` Livro "${titulo}" não encontrado.`);

    document.getElementById("saida").innerHTML = `
      <table>
        <tr>
          <th>Título</th>
          <th>Autor</th>
          <th>Disponíveis</th>
        </tr>
        <tr>
          <td>${livro.titulo}</td>
          <td>${livro.autor}</td>
          <td>${livro.quantidade}</td>
        </tr>
      </table>
    `;

    document.getElementById("tituloPesquisar").value = "";
  } catch (error) {
    document.getElementById("saida").innerHTML = error.message;
  }
}
