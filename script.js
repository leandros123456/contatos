document.getElementById("adicionar").addEventListener("click", () => {
  insertContact({
    nome: document.getElementById("nome").value,
    cidade: document.getElementById("cidade").value,
    telefone: document.getElementById("tel").value,
    foto: document.getElementById("avatar").value,
  });
  fetch("https://68bed45f9c70953d96edc45f.mockapi.io/api/alunos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nome: document.getElementById("nome").value,
      cidade: document.getElementById("cidade").value,
      telefone: document.getElementById("tel").value,
      foto: document.getElementById("avatar").value,
    }),
  })
    .then((_) => console.log("feito"))
    .catch((erro) => console.error(erro));
});

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("contatos").innerHTML = "";
  fetch(`https://68bed45f9c70953d96edc45f.mockapi.io/api/alunos`)
    .then((res) => res.json())
    .then((data) => data.forEach(insertContact));
});

const insertContact = (ctt) => {
  const template = `<div class="card">
      <img class="avatar" src="${ctt.foto}" alt="Foto do contato">
      <div class="info">
        <h2 class="nome">${ctt.nome}</h2>
        <p class="cidade">${ctt.cidade}</p>
        <p class="tel">${ctt.telefone}</p>
      </div>
    </div>`;

  document.getElementById("contatos").innerHTML += template;
};
