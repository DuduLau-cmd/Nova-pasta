
let convidados = [];

document.getElementById("btnCadastrar").addEventListener("click", function () {
    let nome = document.getElementById("convidado").value.trim();

    if (nome === "") {
        alert("Digite um nome.");
        return;
    }

    if (convidados.length >= 10) {
        alert("A lista está cheia!.");
        return;
    }
    convidados.push(nome);
    alert(`Convidado "${nome}" cadastrado com sucesso.`);
    document.getElementById("convidado").value = "";
    
});

// Remover convidado
document.getElementById("btnRemover").addEventListener("click", function () {
    let nomeRemover = prompt("Digite o nome do convidado que deseja remover:");

    if (!nomeRemover) return;

    let index = convidados.indexOf(nomeRemover);

    if (index !== -1) {
        convidados.splice(index, 1);
        alert(`Convidado "${nomeRemover}" removido com sucesso.`);
    } else {
        alert(`Convidado "${nomeRemover}" não encontrado na lista.`);
    }
});

document.getElementById("btnConvidados").addEventListener("click", function () {
    let listaOrdenada = [...convidados].sort();

    let listaHTML = document.getElementById("lista_convidados");
    listaHTML.innerHTML = "";

    listaOrdenada.forEach(function (nome) {
        let li = document.createElement("li");
        li.textContent = nome;
        listaHTML.appendChild(li);
    });
});