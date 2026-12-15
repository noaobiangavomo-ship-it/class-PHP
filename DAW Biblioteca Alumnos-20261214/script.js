// PARTE YA PREPARADA: consultar, mostrar y buscar libros.
const lista = document.getElementById("catalogo");
const contador = document.getElementById("contador");
const buscador = document.getElementById("buscador");
let libros = [];

function mostrarLibros(libros) {
    lista.replaceChildren();
    libros.forEach(function (libro) {
        const articulo = document.createElement("article");
        articulo.classList.add("libro");
        const titulo = document.createElement("h3");
        const descripcion = document.createElement("p");
        const acciones = document.createElement("div");
        const botonEditar = document.createElement("button");
        const botonEliminar = document.createElement("button");

        titulo.textContent = libro.Titulo;
        descripcion.textContent = libro.Autor;
        botonEditar.type = "button";
        botonEditar.textContent = "Editar";
        botonEliminar.type = "button";
        botonEliminar.textContent = "Eliminar";

        botonEditar.addEventListener("click", function () {
            document.getElementById("id").value = libro.id;
            document.getElementById("titulo").value = libro.Titulo;
            document.getElementById("autor").value = libro.Autor;
            document.getElementById("id").readOnly = true;
            documentoEnEdicion = libro.id;
            botonGuardar.textContent = "Guardar cambios";
            document.getElementById("titulo").focus();
        });

        botonEliminar.addEventListener("click", async function () {
            if (!confirm("¿Eliminar \"" + libro.Titulo + "\"?")) {
                return;
            }

            const respuesta = await fetch("/libros/" + encodeURIComponent(libro.id), {
                method: "DELETE"
            });
            const datos = await respuesta.json();

            if (!respuesta.ok || datos.mensaje) {
                alert(datos.mensaje || "No se pudo eliminar el libro.");
                return;
            }

            libros = datos.Libros;
            buscador.value = "";
            mostrarLibros(libros);
        });

        acciones.append(botonEditar, botonEliminar);
        articulo.append(titulo, descripcion, acciones);
        lista.appendChild(articulo);
    });
    contador.textContent = "Libros disponibles: " + libros.length;
}

buscador.addEventListener("input", function () {
    const texto = buscador.value.toLowerCase();
    const filtrados = libros.filter(function (libro) {
        return libro.Titulo.toLowerCase().includes(texto) ||
               libro.Autor.toLowerCase().includes(texto);
    });
    mostrarLibros(filtrados);
});

async function cargarLibros() {
    try {
        contador.textContent = "Cargando libros...";
        const respuesta = await fetch("/libros");
        if (!respuesta.ok) {
            throw new Error("HTTP " + respuesta.status);
        }
        const datos = await respuesta.json();
        libros = datos.Libros;
        mostrarLibros(libros);
    } catch (error) {
        contador.textContent = "No se pudieron cargar los libros.";
        console.log(error);
    }
}
cargarLibros();

// ÚNICA PARTE DE JAVASCRIPT QUE VAMOS A COMPLETAR EN CLASE.
const formulario = document.getElementById("formulario");
const botonGuardar = formulario.querySelector("button");
let documentoEnEdicion = null;

formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    // 01. Recoger los datos del formulario.
    // Declara tres constantes: id, titulo y autor.
    // IDs del HTML: "id", "titulo", "autor".
    // Recuerda document.getElementById(...) y .value.
    const id = document.getElementById("id").value;
    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;
   
    // 02. Agrupar los datos en un objeto JavaScript llamado nuevo_libro.
    // Propiedades: id, titulo, autor (en minúsculas, como la clase Libro).
    // Cada propiedad debe recibir la variable del paso 01, sin comillas.
    const nuevo_libro = {
        id: id,
        titulo: titulo,
        autor: autor
    };

    

    // 03. Realizar el fetch con POST y guardar el resultado en respuesta.
    // Recuerda await y ruta relativa "/libros".
    // Opciones: method "POST", headers con "Content-Type": "application/json",
    // body con JSON.stringify(nuevo_libro).
    const respuesta = await fetch(
        documentoEnEdicion
            ? "/libros/" + encodeURIComponent(documentoEnEdicion)
            : "/libros",
        {
        method: documentoEnEdicion ? "PUT" : "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevo_libro)
        }
    );
    


    // 04. Recibir la respuesta del backend.
    // Declara datos y convierte respuesta a JSON con await y .json().
    // No hagas un segundo fetch.
    const datos = await respuesta.json();

    // 05. Comprobar el resultado y actualizar el catálogo.
    // Si !respuesta.ok, mostrar un mensaje de error con alert y salir (return).
    // Si datos.mensaje existe, mostrarlo con alert y salir (return).
    // Si todo está bien: guardar datos.Libros en la variable global libros,
    // limpiar el buscador y llamar a mostrarLibros(libros).
    // Opcional: limpiar el formulario con formulario.reset().
    if (!respuesta.ok) {
        alert("No se pudo registrar el libro.");
        return;
    }
    if (datos.mensaje) {
        alert(datos.mensaje);
        return;
    }

    libros = datos.Libros;
    buscador.value = "";
    mostrarLibros(libros);
    formulario.reset();
    document.getElementById("id").readOnly = false;
    documentoEnEdicion = null;
    botonGuardar.textContent = "Registrar";
});
