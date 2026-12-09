const entrada = "   ana_gomez@gmail.com   ";

// 1. Eliminar espacios sobrantes
const limpia = entrada.trim(); // "ana_gomez@gmail.com"

// 2. Comprobar si termina en "@gmail.com"
const esGmail = limpia.endsWith("@gmail.com"); // true

// 3. Extraer usuario y reemplazar "_" por espacio
const indiceArroba = limpia.indexOf("@");
const usuario = limpia.slice(0, indiceArroba).replace("_", " "); // "ana gomez"

// 4. Mayúsculas y rellenar hasta 15 caracteres con "*"
const resultado = usuario.toUpperCase().padStart(15, "*");

console.log(esGmail);   // true
console.log(resultado); // "******ANA GOMEZ"


const texto = "JavaScript es genial, aunque javascript a veces cuesta. ¡Qué viva JAVASCRIPT!";

// 1. Array de palabras
const palabras = texto.split(" ");

// 2. Primer y último índice (normalizando primero a minúsculas)
const textoMinus = texto.toLowerCase();
const primerIndice = textoMinus.indexOf("javascript");     // 0
const ultimoIndice = textoMinus.lastIndexOf("javascript"); // 66

// 3. Reemplazar todas las apariciones por "JS"
const textoCensurado = textoMinus.replaceAll("javascript", "JS");
// "JS es genial, aunque JS a veces cuesta. ¡qué viva JS!"

// 4. Últimos 10 caracteres (índice negativo) repetidos 3 veces
const ultimos10 = textoCensurado.slice(-10); // "é viva JS!"
const repetido = ultimos10.repeat(3);

console.log(palabras);
console.log(primerIndice, ultimoIndice);
console.log(repetido); // "é viva JS!é viva JS!é viva JS!"


let playlist = ["Canción A", "Canción B", "Canción C", "Canción D"];

// 1. Añadir al final y al principio
playlist.push("Canción E");
playlist.unshift("Intro");
// ["Intro", "Canción A", "Canción B", "Canción C", "Canción D", "Canción E"]

// 2. Eliminar la última y guardarla
const eliminada = playlist.pop(); // "Canción E"

// 3. Reemplazar "Canción B" y "Canción C" usando splice
const indiceB = playlist.indexOf("Canción B"); // 2
playlist.splice(indiceB, 2, "Canción X", "Canción Y");
// ["Intro", "Canción A", "Canción X", "Canción Y", "Canción D"]

// 4. Copiar los 2 primeros sin modificar el original
const favoritas = playlist.slice(0, 2); // ["Intro", "Canción A"]

// 5. Unir en un string
const textoPlaylist = playlist.join(" -> ");

console.log(eliminada);     // "Canción E"
console.log(favoritas);     // ["Intro", "Canción A"]
console.log(textoPlaylist); // "Intro -> Canción A -> Canción X -> Canción Y -> Canción D"

const puntos = [45, 120, 8, 95, 10, 60, 150, 32];

// 1. Comprobar si existe el 95
const tiene95 = puntos.includes(95); // true

// 2. Todos > 5 y alguno > 140
const todosMayores5 = puntos.every(p => p > 5);     // true
const algunoMayor140 = puntos.some(p => p > 140); // true

// 3. Filtrar aprobados (>= 50)
const aprobados = puntos.filter(p => p >= 50); // [120, 95, 60, 150]

// 4. Sumar +10 de bonus a los aprobados
const conBonus = aprobados.map(p => p + 10); // [130, 105, 70, 160]

// 5. Suma total del array original
const sumaTotal = puntos.reduce((acumulador, actual) => acumulador + actual, 0); // 520

// 6. Ordenar de menor a mayor (modifica el array original)
puntos.sort((a, b) => a - b); // [8, 10, 32, 45, 60, 95, 120, 150]

console.log({ tiene95, todosMayores5, algunoMayor140, aprobados, conBonus, sumaTotal, puntos });

const usuarios = [
    { nombre: "Lucía", edad: 17 },
    { nombre: "Marcos", edad: 22 },
    { nombre: "Elena", edad: 19 },
    { nombre: "Carlos", edad: 15 }
];

// 1. Primer mayor de edad
const primerMayor = usuarios.find(u => u.edad >= 18);
// { nombre: "Marcos", edad: 22 }

// 2. Índice de "Elena"
const indiceElena = usuarios.findIndex(u => u.nombre === "Elena"); // 2

// 3. Recorrer e imprimir con template literals
usuarios.forEach(u => {
    console.log(`${u.nombre} tiene ${u.edad} años`);
});


// 1. 15 de marzo de 2026 a las 14:30:00 (recuerda: enero es 0, marzo es 2)
const fecha = new Date(2026, 2, 15, 14, 30, 0);

// 2. Día de la semana (0 = domingo ... 6 = sábado)
const diasSemana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const numDia = fecha.getDay(); // 0
console.log(`Número: ${numDia}, Día: ${diasSemana[numDia]}`); // "Número: 0, Día: Domingo"

// 3. Sumar 25 días (pasa automáticamente a abril)
fecha.setDate(fecha.getDate() + 25); // 9 de abril de 2026

// 4. Formatear
console.log(fecha.toLocaleDateString("es-ES")); // "9/4/2026"
console.log(fecha.toISOString());               // "2026-04-09T12:30:00.000Z" (ajustado a UTC)

// 1. Milisegundos actuales
const ahoraMs = Date.now();

// 2. Fecha objetivo en milisegundos
const objetivoMs = Date.parse("2026-12-31T23:59:59");

// 3. Calcular días completos restantes
const diferenciaMs = objetivoMs - ahoraMs;
const msPorDia = 1000 * 60 * 60 * 24;
const diasRestantes = Math.floor(diferenciaMs / msPorDia);

console.log(`Faltan ${diasRestantes} días completos.`);

const logs = [
    "2025-02-10 | error | fallo de conexión ",
    " 2025-02-11 | INFO | usuario logueado",
    "2025-02-12 | ERROR | base de datos caída",
    "2025-02-15 | info | sesión cerrada  "
];

const resultadoLogs = logs
    // 1. Limpiar y separar en partes
    .map(registro => {
        const partes = registro.trim().split("|");
        return {
            fecha: partes[0].trim(),
            tipo: partes[1].trim().toUpperCase(),
            mensaje: partes[2].trim()
        };
    })
    // 2. Filtrar solo los de tipo "ERROR"
    .filter(item => item.tipo === "ERROR")
    // 3. Formatear fecha a es-ES y mensaje a mayúsculas
    .map(item => {
        // Añadimos T00:00:00 para evitar que el cambio horario UTC reste un día
        const fechaObj = new Date(`${item.fecha}T00:00:00`);

        // Formateamos con 2 dígitos usando getDate/getMonth + padStart (o toLocaleDateString)
        const dia = String(fechaObj.getDate()).padStart(2, "0");
        const mes = String(fechaObj.getMonth() + 1).padStart(2, "0");
        const anio = fechaObj.getFullYear();

        return `[${dia}/${mes}/${anio}] - ${item.mensaje.toUpperCase()}`;
    });

console.log(resultadoLogs);
/* Resultado:
[
  "[10/02/2025] - FALLO DE CONEXIÓN",
  "[12/02/2025] - BASE DE DATOS CAÍDA"
]
*/

