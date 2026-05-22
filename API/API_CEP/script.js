async function consultarAPI() {
    const cep = document.getElementById('meuCep').value;
    const tela = document.getElementById('resultado');
    tela.innerHTML = "Carregando...";

    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .catch(error => {
        tela.innerHTML = "CEP inválido!";
    });
    const dados = await resposta.json();

    if (dados.erro) {
        tela.innerHTML = "CEP não encontrado!";
    } else {
                        //crase aqui
        tela.innerHTML = `
            <p><b>CEP:</b> ${dados.cep}</p>
            <p><b>Complemento:</b> ${dados.complemento}</p>
            <p><b>Unidade:</b> ${dados.unidade}</p>
            <p><b>Estado:</b> ${dados.estado}</p>
            <p><b>Região:</b> ${dados.regiao}</p>
            <p><b>IBGE:</b> ${dados.ibge}</p>
            <p><b>GIA:</b> ${dados.gia}</p>
            <p><b>DDD:</b> ${dados.ddd}</p>
            <p><b>SIAFI:</b> ${dados.siafi}</p>
            <p><b>Rua:</b> ${dados.logradouro}</p>
            <p><b>Bairro:</b> ${dados.bairro}</p>
            <p><b>Cidade:</b> ${dados.localidade} - ${dados.uf}</p>
        `;//<-- crase aqui tbm
    }
}