let alunos = [];

document.getElementById("cadastro").addEventListener("click", function () {
    let nome = document.getElementById("nome").value.trim();
    let nota1 = parseFloat(document.getElementById("primeiro").value);
    let nota2 = parseFloat(document.getElementById("segundo").value);
    let nota3 = parseFloat(document.getElementById("terceiro").value);
    let nota4 = parseFloat(document.getElementById("quarto").value);

    if (
        nome === "" ||
        isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)
    ) {
        alert("Preencha corretamente o nome e as 4 notas.");
        return;
    }

    let media = (nota1 + nota2 + nota3 + nota4) / 4;
    let status = "";

    if (media >= 7) {
        status = "Aprovado";
    } else if (media >= 4) {
        status = "Em Recuperação";
    } else {
        status = "Reprovado";
    }

    alunos.push({ nome: nome, status: status });

    alert(`Aluno ${nome} cadastrado com média ${media.toFixed(2)} — ${status}`);

    document.getElementById("nome").value = "";
    document.getElementById("primeiro").value = "";
    document.getElementById("segundo").value = "";
    document.getElementById("terceiro").value = "";
    document.getElementById("quarto").value = "";
});

document.getElementById("relatorio").addEventListener("click", function () {
    let lista = document.getElementById("lista_alunos");
    lista.innerHTML = "";

    if (alunos.length === 0) {
        alert("Nenhum aluno cadastrado.");
        return;
    }

    alunos.forEach(function (aluno) {
        let li = document.createElement("li");
        li.textContent = `${aluno.nome} — ${aluno.status}`;
        lista.appendChild(li);
    });
});