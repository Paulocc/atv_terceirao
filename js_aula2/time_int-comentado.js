//Este é um exemplo do uso do setTimeout e setInterval juntos
//Simulando um jogo
console.log("Prepare-se...");

setTimeout(function() {
    console.log("Valendo!");
    
    let tempo = 5;

    let jogo = setInterval(function() {
        console.log("Tempo restante:", tempo);
        tempo--;

        if (tempo < 0) {
            clearInterval(jogo);
            console.log("Fim de jogo!");
        }
    }, 1000);

}, 2000);