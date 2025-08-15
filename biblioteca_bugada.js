
/** 
let livros = [];

function add(t, a, q){
  const l = { titulo: t, autor: a, quantidade: q };
  livros.push(l);
}

function emprestimo(titulo){
for (let i = 0; i < livros.length; i++){
  const l = livros[i];
  if (l.titulo == titulo){
    l.quantidade = l.quantidade - 1;
    if (l.quantidade < 0){
      console.log("Erro"); 
      }
      }
      }
      }
      
      // "Teste"
add("JS Iniciante", "Fulano", 1);
emprestimo("JS Iniciante");
emprestimo("JS Iniciante");

console.log("Fim");
*/