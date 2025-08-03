    function valor(){
    let valorFinal;
    let venda = parseFloat(document.getElementById("venda").value);
   
    let formaPagamento = (document.getElementById("pagamento").value)
    
    if (formaPagamento === "avista") {
        valorFinal = venda * 0.95; 
    } else {
        valorFinal = venda; 
    }
    
    document.getElementById("resultado_venda").textContent = valorFinal.toFixed(2)
}