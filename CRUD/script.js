let alunos = JSON.parse(localStorage.getItem("alunos")) || [];
mostrarAlunos();

function adicionarAluno() {
  const input = document.getElementById("nomeAluno");
  const nome = input.value;

  if (nome === "") {
    alert("Digite um nome");
    return;
  }

  //CREATE
  alunos.push(nome);
  salvarDados();
  input.value = "";

  mostrarAlunos();
}

function mostrarAlunos() {
  const lista = document.getElementById("listaAlunos");

  lista.innerHTML = "";

  //READ
  alunos.forEach((aluno, index) => {
    lista.innerHTML += `
      <li>
        ${aluno}

        <button onclick="editarAluno(${index})">
          Editar</button>

        <button onclick="removerAluno(${index})">
          Remover</button>
      </li>
    `;
  });
}

function editarAluno(index) {
  const novoNome = prompt("Novo nome:"); //UPDATE

  if (novoNome !== null && novoNome !== "") {
    alunos[index] = novoNome;
    salvarDados();
    mostrarAlunos();
  }
}

function removerAluno(index) {
  //DELETE
    alunos.splice(index, 1);
    salvarDados();
    mostrarAlunos();
}

function salvarDados() {
  localStorage.setItem("alunos", JSON.stringify(alunos));
}