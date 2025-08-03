window.onload = function Acompanhamentos() {
    let btnAcompanhamentos = document.getElementById("btnacompanhamentos");
    let selectAcompanhamentos = document.getElementById("Acompanhamentos");
    selectAcompanhamentos.style.display = "none";
    btnAcompanhamentos.addEventListener("click", function () {
        selectAcompanhamentos.style.display = "block";
    });
}
function preco(){
   let sanduichesel = document.getElementById("sanduiche");
   let sanduicheEsc = sanduichesel.value;

   let precoSan = {
    frango: 10,
    carne: 15,
    atum: 21,
    ovo: 20
   }
   let preco = precoSan[sanduicheEsc]
   let acompanhamentos = 2
   let acompanhamentosSelecionados = Array.from(document.getElementById("Acompanhamentos").selectedOptions);
   let precoacom = acompanhamentosSelecionados.length * acompanhamentos
   let total = preco + precoacom
    document.getElementById("total").textContent = total.toFixed(2)

}