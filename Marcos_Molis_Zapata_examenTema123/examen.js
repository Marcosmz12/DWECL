//Marcos Molis Zapata 2ºDAW

//ejercicio 01
function ejercicio01(cadena) {
    const vocales = "aeiou";
    let contador = 0;

    for (const letra of cadena.toLowerCase()) {
        if (vocales.includes(letra)) {
            contador++;
        }
    }

    console.log("Contiene " + contador + " vocales");
    return contador;
}
//Ejemplo de uso:
ejercicio01("AEIOU");

//Ejercicio 02

function ejercicio02(limite = 100) {
    for (let i = 1; i <= limite; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("div 3 + 5");
        } else if (i % 3 === 0) {
            console.log("div 3");
        } else if (i % 5 === 0) {
            console.log("div 5");
        } else {
            console.log(i);
        }
    }
}
//Ejemplo de uso:
ejercicio02(10);

//Ejercicio 03

function ejercicio03(texto) {
    let abiertos = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "(") abiertos++;

        if (texto[i] === ")") abiertos--;

        if (abiertos < 0) return false;
    }

    return abiertos === 0;
}

//Ejemplo de uso: 
console.log(ejercicio03("(cc)")); // true
console.log(ejercicio03(")(")); // false


//Ejercicio 04

function ejercicio04(minutos) {
    let segundos = 0;

    const reloj = setInterval(() => {
        let m = minutos < 10 ? "0" + minutos : minutos;
        let s = segundos < 10 ? "0" + segundos : segundos;

        console.log(m + ":" + s);

        if (minutos === 0 && segundos === 0) {
            console.log("Tiempo terminado");
            clearInterval(reloj);
        } else if (segundos === 0) {
            minutos--;
            segundos = 59;
        } else {
            segundos--;
        }
    }, 1000);
}

// Ejemplo de uso (con minutos enteros):
ejercicio04(1);

function ejercicio05(fechas) {
    let menor = fechas[0];

    for (let i = 1; i < fechas.length; i++) {
        // Le damos la vuelta: "dd/mm/aaaa" -> "aaaa/mm/dd"
        let actual = fechas[i].split("/").reverse().join("/");
        let guardada = menor.split("/").reverse().join("/");

        if (new Date(actual) < new Date(guardada)) {
            menor = fechas[i];
        }
    }

    return menor;
}

// Ejemplo de uso:
const listaFechas = ["10/05/2024", "01/12/2023", "20/01/2025", "15/08/2023"];
console.log(ejercicio05(listaFechas)); // "15/08/2023"


//Ejercicio 06

const productos = [
    { id: 1, nombre: "Laptor Gamer", categoria: "Electronica", precio: 1500, stock: 10 },
    { id: 2, nombre: "Silla de Oficina", categoria: "Hogar", precio: 250, stock: 20 },
    { id: 3, nombre: "Libro Clean Code", categoria: "Libros", precio: 45, stock: 50 },
]


function ejercicio06(productos, categoria) {
    let total = 0;

    for (let index = 0; index < productos.length; index++) {

        if (!categoria || productos[index].categoria === categoria) {
            total += productos[index].precio * productos[index].stock;
        }

    }
    return `El precio total de ${categoria} = ${total}€`;
}

//Ejemplos de uso:
console.log(ejercicio06(productos, "Electronica"))
console.log(ejercicio06(productos, "Hogar"))

//Ejercicio 07

// Clase base
class Cuenta {
    constructor(titular, saldo = 0) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(cantidad) {
        this.saldo += cantidad;
    }

    retirar(cantidad) {
        if (cantidad <= this.saldo) {
            this.saldo -= cantidad;
            return true;
        }
        return false;
    }
}

// Clase derivada: CuentaAhorro
class CuentaAhorro extends Cuenta {
    constructor(titular, saldo = 0, tasaInteres = 0) {
        super(titular, saldo);
        this.tasaInteres = tasaInteres;
    }

    aplicarInteres() {
        this.saldo += this.saldo * this.tasaInteres;
    }
}

// Clase derivada: CuentaCorriente
class CuentaCorriente extends Cuenta {
    constructor(titular, saldo = 0, limiteCredito = 0) {
        super(titular, saldo);
        this.limiteCredito = limiteCredito;
    }

    retirar(cantidad) {
        if (cantidad <= this.saldo + this.limiteCredito) {
            this.saldo -= cantidad;
            return true;
        }
        return false;
    }
}

// --- Ejemplos de uso ---
const cuentaBase = new Cuenta("Juan");
cuentaBase.depositar(100);
console.log(cuentaBase.retirar(50));  // true (saldo: 50)
console.log(cuentaBase.retirar(200)); // false (saldo sigue en 50)
console.log(cuentaBase)

const ahorro = new CuentaAhorro("Ana", 1000, 0.05);
ahorro.aplicarInteres();
console.log(ahorro.saldo); // 1050
console.log(ahorro)


const corriente = new CuentaCorriente("Luis", 500, 300);
console.log(corriente.retirar(700)); // true
console.log(corriente.saldo);        // -200
console.log(corriente.retirar(200)); // false (supera el límite de -300)
console.log(corriente);

