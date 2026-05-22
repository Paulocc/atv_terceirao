function buscarUsuario() {
  //chamada para API pública
  fetch("https://randomuser.me/api/")
    .then(response => response.json()) //converte para JSON
    .then(data => {
      const usuario = data.results[0];
                                                      //aqui é crase
      document.getElementById("resultado").innerHTML = ` 
        <p><strong>Nome:</strong> ${usuario.name.first} ${usuario.name.last}</p>
        <p><strong>Nome da rua:</strong> ${usuario.location.street.name}</p>
        <p><strong>Email:</strong> ${usuario.email}</p>
        <p><strong>Cidade:</strong> ${usuario.location.city}</p>
        <img src="${usuario.picture.medium}" alt="Foto do usuário">
      `;// <-- aqui tbm
    })
    .catch(error => {
      console.error("Erro:", error);
    });
}