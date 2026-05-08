//Um laço de repetição repete algo
//Até que algum condição seja satisfeta
//Neste caso, declaramos um variável i, com o valor inicial 0
//nossa condição vai ser "i < 5", ou seja
//enquanto i for menor que 5, o laço de repetição continua
//Por fim, a cada repetição i adiciona +1
for (let i = 0; i < 5; i++){
    console.log("Repetição de número "+i);
}


//O while é como o for
//porém você só declara a condição de parada
//Dentro do código você tem que colocar
//algo para fazer com que o while pare
//caso contrário, ele ficará executando infinitamente
let i = 0;

while(i<5){
    console.log("O valor de i é: "+i);
    i++;
}
