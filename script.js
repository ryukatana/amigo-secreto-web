const nomes = [];

function adicionarNome() {
  const input = document.getElementById('nome');
  const nome = input.value.trim();

  if (nome === "") {
    alert("Por favor, insira um nome válido.");
    return;
  }

  nomes.push(nome);
  atualizarLista();
  input.value = "";
  input.focus();
}

function atualizarLista() {
  const lista = document.getElementById('lista');
  lista.innerHTML = "";

  nomes.forEach(nome => {
    const li = document.createElement('li');
    li.textContent = nome;
    lista.appendChild(li);
  });
}

function sortearNome() {
  if (nomes.length === 0) {
    alert("Adicione pelo menos um nome antes de sortear.");
    return;
  }

  const indice = Math.floor(Math.random() * nomes.length);
  const sorteado = nomes[indice];

  const resultado = document.getElementById('resultado');
  resultado.textContent = `✅ O amigo secreto sorteado é: ${sorteado}`;
}
