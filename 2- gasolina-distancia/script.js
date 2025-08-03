function calculos(){

    let distancia = parseFloat(document.getElementById("distancia").value);
    let consumo = parseFloat(document.getElementById("consumo").value);
    let preco = parseFloat(document.getElementById("preco").value);
    let pessoas = parseInt(document.getElementById("passageiros").value);

    let litrosNecessarios = distancia / consumo;
    let custoTotal = litrosNecessarios * preco;
    let custoPorPessoa = custoTotal / pessoas;

    document.getElementById("resultado_gasolina_litros").textContent = litrosNecessarios.toFixed(2)
    document.getElementById("resultado_custo").textContent = custoTotal.toFixed(2)
    document.getElementById("resultado_custo_pessoa").textContent = custoPorPessoa.toFixed(2)
}
