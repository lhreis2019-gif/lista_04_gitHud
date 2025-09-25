const salario = document.getElementById("idInNumero");
const btnSalario = document.getElementById("btnSalario");
const resultado = document.getElementById("idOnResultado");

function btnCalcularSalario() {
    let sal = Number(salario.value);
    let novoSal;
    if(sal <= 1412.00){
        novoSal = sal + (sal * 0.5);
        resultado.innerText = "O novo sálario é de R$ "+novoSal;
    }else{
        novoSal = sal + (sal * 0.4);
        resultado.innerText = "O novo sálario é de R$ "+novoSal;
    }
}