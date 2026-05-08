let contador = 0;

//Executa a cada 1 segundo
//setInterval serve para executar algo
//Em um intervalo de tempo determinado.
let intervalo = setInterval(function() {
    contador++;
    console.log("Contador:", contador);

    //Para o intervalo depois de 5 repetições
    if (contador === 5) {
        clearInterval(intervalo); //Se a condição for verdadeira,
        //o clearInterval vai parar o setInterval.
        //um setInterval sempre vai precisar de um clearInterval
        //Caso não tenha, fica rodando infinitamente.
        console.log("Parou!");
    }
}, 1000); //O 1000 aqui é em milissegundos, neste caso
//equivale a 1 segundo.