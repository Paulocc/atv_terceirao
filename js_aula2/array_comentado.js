//Um array é como uma lista
//Cada item da lista possui um índice
//Os índices começam em 0
//Nesse caso, Batman seria o índice 0,
//Vingadores o índice 1, e Duna o índice 3.
let filmes = ["Batman", "Vingadores", "Duna"];

//Para mostrar apenas um item dessa lista
//é necessário utilizar a sua posição na lista
//neste caso, 1 vai ser "Vingadores"
console.log(filmes[1]);

//Com "push()", você adiciona um item ao fim da lista
filmes.push("Barbie");
console.log(filmes);
//Com "pop()", você remove o último item da lista
filmes.pop();
console.log(filmes);
//Remove o índice 1, nesse caso "Vingadores"
//O primeiro número representa a posição
//O segundo número e a quantidade de coisas
//a serem removidas depois da posição
//ex: se for 2, vai remover 2 filmes começando
//da posição 1
filmes.splice(1, 1);
console.log(filmes);
