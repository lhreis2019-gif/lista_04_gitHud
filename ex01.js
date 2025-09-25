const numero = document.getElementById("idInNumero");
const btnCalcular = document.getElementById("btnParouImpar");
const resultado = document.getElementById("idOnResultado");

function btnCalcularImparOupar() {
    const raw = numero.value.trim();
    if (raw === "") {
        resultado.innerText = "Por favor, digite um número.";
        return;
    }
    const num = parseInt(raw, 10);
    if (Number.isNaN(num)) {
        resultado.innerText = "Entrada inválida. Digite apenas números inteiros.";
        return;
    }
    const tipo = (num % 2 === 0) ? 'Par' : 'Ímpar';
    resultado.innerText = `O número ${num} é ${tipo}.`;
}

// adiciona listener como fallback (o HTML também usa onclick)
if (btnCalcular) {
    btnCalcular.addEventListener('click', btnCalcularImparOupar);
}