const entrada = " ana_gonzalez@gmail.com ";

const contiene = entrada.includes("@gmail.com");

const limpieza = entrada.trim();

const empieza = limpieza.startsWith("a")

console.log(limpieza);
console.log(contiene);
console.log(empieza);


const arroba = limpieza.indexOf("@");
console.log(arroba);

const quitar = limpieza.replace("_", " ");
const corta = quitar.slice(0, arroba)
console.log(corta)
console.log(quitar);


const texto = "JavaScript es genial, aunque javascript a veces cuesta. ¡Qué viva JAVASCRIPT!";
const pequeño = texto.toLowerCase();
const palabras = texto.split(" ");

console.log(texto);
console.log(palabras);
console.log(pequeño);


const primero = pequeño.indexOf("javascrpit");
console.log(primero);

const ultimo = pequeño.lastIndexOf("javascript");
console.log(ultimo)

const censura = pequeño.replaceAll("javascript", "JS");
console.log(censura);

const ultimos10 = pequeño.slice(-10);
console.log(ultimos10);

const repe = ultimos10.repeat(3);
console.log(repe)