let contador = 0;

//Executa a cada 1 segundo
let intervalo = setInterval(function() {
    contador++;
    console.log("Contador:", contador);

    //Para o intervalo depois de 5 repetições
    if (contador === 5) {
        clearInterval(intervalo);
        console.log("Parou!");
    }
}, 1000);