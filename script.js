const prefixos={
    "Semanal":"1.000mts",
    "Mensal": "3,500mts",
    "Trimestral": "10.000mts",
    "Anual": "35.000mts",
    "Empresa": "Contrato cortesia27.000mts anual ",
};
function actualizarTelefone(){
    const paisSelecionado = document.getElementById("pais").value;
    const prefixo = prefixos[paisSelecionado]||"";
    const telefone = document.getElementById("telefone");
    telefone.value = prefixo +" ";
    telefone.focus();
    
}