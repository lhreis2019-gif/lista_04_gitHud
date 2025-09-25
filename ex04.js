const idade = document.getElementById("idInNumero");
const btnCalcular = document.getElementById("btnEleitor");
const resultado = document.getElementById("idOnResultado");

function btnCalcularEleitor() {
    const idade1 = Number(idade.value);
    if(idade1 < 16){
        resultado.innerText = "Não Eleitor";
    }else if(idade1 >= 18 && idade1 <= 65){
        resultado.innerText = "Eleitor Obrigatório";
    }else{
        resultado.innerText = "Eleitor Facultativo";
    }



}