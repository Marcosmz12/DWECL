class Alumno {
    constructor(nombre, edad, nota) {
        this.nombre = nombre,
            this.edad = edad,
            this.nota = nota
    };

    aprobado() {
        return this.nota >= 5;
    };

    mostrarDatos() {
        return `Nombre: ${this.nombre} Edad: ${this.edad} Nota: ${this.nota}`
    };


};

//Creamos array vacio
let alumnos = [];

const formulario = document.getElementById("formulario");
const tablaAlumnos = document.getElementById("tablaAlumnos");
const media = document.getElementById("media");

cargarAlumnos();

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const edad = Number(document.getElementById("edad").value);
    const nota = Number(document.getElementById("nota").value);

    //if (!nombre || edad < 1 || edad > 120 || !Number.isFinite(nota) || !Number.isFinite(nota)) {
    //    alert("Hay valores no aptos");
    //    return;
    //};

    const alumno = new Alumno(nombre, edad, nota);
    alumnos.push(alumno);

    mostrarAlumnos();

    formulario.reset();

});


function mostrarAlumnos() {
    tablaAlumnos.replaceChildren();

    alumnos.forEach((alumnos, indi) => {
        const fila = document.createElement("tr");
        const celdaNombre = document.createElement("td");
        celdaNombre.textContent = alumnos.nombre;

        const celdaEdad = document.createElement("td");
        celdaEdad.textContent = alumnos.edad;

        const celdaNota = document.createElement("td");
        celdaNota.textContent = alumnos.nota;

        const celdaResultado = document.createElement("td");
        if (alumnos.aprobado()) {
            celdaResultado.textContent = "Aprobado";
            celdaResultado.className = "aprobado";
        } else {
            celdaResultado.textContent = "Suspenso";
            celdaResultado.className = "suspenso";
        }

        const celdaEliminar = document.createElement("td");
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "Eliminar";

        btnEliminar.dataset.indice = indi;
        celdaEliminar.appendChild(btnEliminar);

        fila.append(celdaNombre, celdaEdad, celdaNota, celdaResultado, celdaEliminar);
        tablaAlumnos.appendChild(fila);
    });

    calcularMedia();
};


//Borrar Alumnos

tablaAlumnos.addEventListener("click", function (e) {
    if (e.target.classList.contains("Eliminar")) {
        const indice = Number(e.target.dataset.indice);
        alumnos.splice(indice, 1);
        mostrarAlumnos();
        guardarAlumnos();
    }
})

function calcularMedia() {
    if (alumnos.length === 0) {
        media.textContent = "";
        return;
    }

    let suma = 0;
    alumnos.forEach((alumnos) => {
        suma += alumnos.nota;
    });


    const notaMedia = suma / alumnos.length;
    media.textContent = `Nota media: ${notaMedia}`
}

function guardarAlumnos() {
    localStorage.setItem("alumnos", JSON.stringify(alumnos));

}

function cargarAlumnos() {
    const datos = localStorage.getItem("alumnos");

    if (datos !== null) {
        const alumnosGurdados = JSON.parse(datos);

        alumnos = alumnosGurdados.map(a => new Alumno(a.nombre, a.edad, a.nota));
    }

    mostrarAlumnos();
}