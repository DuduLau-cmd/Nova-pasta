function porcentagem() {

    let alunosPcdInput = document.getElementById("alunos_pcd");
    let alunosInput = document.getElementById("alunos");

    let alunosPcd = parseInt(alunosPcdInput.value);
    let alunos = parseInt(alunosInput.value);

    let totalAlunos = alunosPcd + alunos;
    
    let percentualPcd = ((alunosPcd / totalAlunos) * 100).toFixed(2);

    document.getElementById("total_alunos").textContent = totalAlunos;
    document.getElementById("percentual_pcd").textContent = percentualPcd;
}
