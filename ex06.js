const nome = document.getElementById("idInNome");
const numeroDaConta = document.getElementById("idInNumeroDaConta");
const saldo = document.getElementById("idInSaldo");
const btnCalcular = document.getElementById("btnDadosBancarios");
const resultado = document.getElementById("idOnResultado");

function btnCalcularDadosBancarios() {
    const nome1 = String(nome.value);
    const numeroDaConta1 = String(numeroDaConta.value);
    let saldo1 = Number(saldo.value);
    if(saldo1 < 1000){
        saldo1 = saldo1 - 25;
        resultado.innerText = "O cliente "+nome1+" com a conta número "+numeroDaConta1+" possui o saldo de R$ "+saldo1;
    }else if(saldo1 < 2000){
        saldo1 = saldo1 - 20;
        resultado.innerText = "O cliente "+nome1+" com a conta número "+numeroDaConta1+" possui o saldo de R$ "+saldo1;
    }else if(saldo1 >= 3500 ){
        saldo1 = saldo1 - 13;
        resultado.innerText = "O cliente "+nome1+" com a conta número "+numeroDaConta1+" possui o saldo de R$ "+saldo1;
    }else{
        saldo1 = saldo1;
        resultado.innerText = "O cliente "+nome1+" com a conta número "+numeroDaConta1+" possui o saldo de R$ "+saldo1;
    }
}