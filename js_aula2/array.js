let filmes = ["Batman", "Vingadores", "Duna"];

//console.log(filmes[1]);
filmes.push("Barbie");

for(let i=0; i<4; i++){
    console.log(filmes[i]);
}

//console.log(filmes);

//filmes.pop();
//console.log(filmes);

filmes.splice(1, 1);
console.log(filmes);
