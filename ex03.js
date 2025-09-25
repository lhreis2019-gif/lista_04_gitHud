const numero = document.getElementById("idInNumero");
const btnCalcular = document.getElementById("btnRaiz");
const resultado = document.getElementById("idOnResultado");

function btnCalcularRaiz() {
    const num = Number(numero.value);
    const num1 = Math.trunc(num/100);
    let num2 = num %100;
    let soma = Math.pow((num1 + num2),2);
    if(soma == num){
        resultado.innerText = "O número "+num+" possui as caracteristicas";
    }else{
        resultado.innerText = "O número "+num+" não possui as caracteristicas";
    }
}