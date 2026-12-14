let cursos = [];

const buscador = document.querySelector("#buscador");
const contenedorCursos = document.querySelector("#cursos");
const resumen = document.querySelector("#resumen");
const formulario = document.querySelector("#formulario");
const confirmacion = document.querySelector("#confirmacion");

function mostrarCursos() {
    const textoBuscado = buscador.value.toLowerCase().trim();
    contenedorCursos.replaceChildren();

    const cursosEncontrados = cursos.filter(function (curso) {
        return curso.nombre.toLowerCase().includes(textoBuscado);
    });

    for (const curso of cursosEncontrados) {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";

        const imagen = document.createElement("img");
        imagen.className = "imagen-curso";
        imagen.src = curso.imagen;
        imagen.alt = "Imagen del curso " + curso.nombre;

        const titulo = document.createElement("h3");
        titulo.textContent = curso.nombre;

        const descripcion = document.createElement("p");
        descripcion.textContent = curso.descripcion;

        const precio = document.createElement("strong");
        precio.textContent = curso.precio + " €";

        tarjeta.append(imagen, titulo, descripcion, precio);
        contenedorCursos.append(tarjeta);
    }

    if (cursosEncontrados.length === 1) {
        resumen.textContent = "Se encontró 1 curso.";
    } else if (cursosEncontrados.length > 1) {
        resumen.textContent = "Se encontraron " + cursosEncontrados.length + " cursos.";
    } else {
        resumen.textContent = "No se encontraron cursos.";
    }
}

async function cargarCursos() {
    resumen.textContent = "Cargando cursos...";

    try {
        const respuesta = await fetch("/cursos");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar el catálogo");
        }

        cursos = await respuesta.json();
        mostrarCursos();
    } catch (error) {
        resumen.textContent = "No se pudo cargar el catálogo.";
    }
}

buscador.addEventListener("input", mostrarCursos);
cargarCursos();

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.querySelector("#nombre").value.trim();
    const descripcion = document.querySelector("#descripcion").value.trim();
    const precio = document.querySelector("#precio").value;

    if (nombre === "" || descripcion === "" || precio === "") {
        confirmacion.textContent = "Completa todos los campos.";
        return;
    }

    if (Number(precio) < 0) {
        confirmacion.textContent = "El precio no puede ser negativo.";
        return;
    }

    confirmacion.textContent =
        "Datos recibidos: " + nombre + " - " +
        descripcion + " - " + precio + " €";
});