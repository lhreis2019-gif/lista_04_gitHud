const a = document.getElementById("idInNumeroA");
const b = document.getElementById("idInNumeroB");
const c = document.getElementById("idInNumeroC");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("idOnResultado");

function btnCalcularBhaskara(){
    const numA = Number(a.value);
    const numB = Number(b.value);
    const numC = Number(c.value);
    let delta = Math.pow(numB,2) - 4 * numA * numC;
    
     if (delta < 0) {
        resultado.innerText ="O valor do delta é: " +delta+  "\n " + "RAÍZES IMAGINÁRIAS"
    } else if (delta === 0) {
        resultado.innerText ="O valor do delta é: " +delta+  "\n " + "RAÍZ ÚNICA"
    } else {
        resultado.innerText = "O valor do delta é: " +delta+  "\n " + "RAÍZES DISTINTAS"
    }
}

