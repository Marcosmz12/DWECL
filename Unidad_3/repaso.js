const contiene = "Hola me llamo pepe";

const texto = contiene.includes("pepe");

const empieza = contiene.startsWith("Hola");
const termina = contiene.endsWith("Hola");

console.log(texto);
console.log(empieza)
console.log(termina);

const incluir = document.getElementById("texto")


if (contiene.includes("pepe")) {
    incluir.innerHTML = `${contiene}`
} else {
    incluir.innerHTML = "No contiene el nombre pepe"
}



let nota = document.getElementById("nota")
let nota2 = document.getElementById("nota2")
let nota3 = document.getElementById("nota3")



function calcularMedia() {

    const total = nota + nota2 + nota3;
    const media = total / 3

    const resultado = document.getElementById("media").innerHTML += `${media}`
    console.log(resultado)
}
