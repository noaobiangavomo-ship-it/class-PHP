# BIBLIOTECA DIGITAL - Construir el backend desde cero.
# Un servidor: 8001. Sin CORS ni base de datos.

from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

# 02. Definir base con Path(__file__).resolve().parent.
ROOT = Path(__file__).resolve().parent

# 03. Crear la aplicación llamada app con FastAPI().
app = FastAPI(title="Biblioteca Digital")


# 04. Modelo dinámico para los datos recibidos en el POST.
class Libro(BaseModel):
    id: str = Field(..., min_length=1)
    titulo: str = Field(..., min_length=1)
    autor: str = Field(..., min_length=1)


# 05. Lista de libros ya preparada.
libros = [
    {"id": "1", "Titulo": "titulo1", "Autor": "Autor1"},
    {"id": "2", "Titulo": "titulo2", "Autor": "Autor2"},
    {"id": "3", "Titulo": "titulo3", "Autor": "Autor3"}
]


@app.get("/")
def inicio():
    return FileResponse(ROOT / "index.html", media_type="text/html")


@app.get("/styles.css")
def estilos():
    return FileResponse(ROOT / "styles.css", media_type="text/css")


@app.get("/script.js")
def javascript():
    return FileResponse(ROOT / "script.js", media_type="application/javascript")


@app.get("/libros")
def obtener_libros():
    return {"Libros": libros}


@app.post("/libros")
def registrar_libro(nuevo_libro: Libro):
    if nuevo_libro.id.strip() == "" or nuevo_libro.titulo.strip() == "" or nuevo_libro.autor.strip() == "":
        return {"mensaje": "El identificador, titulo y autor no pueden estar vacios."}

    for libro in libros:
        if libro["id"] == nuevo_libro.id:
            return {"mensaje": "Ya existe un libro con ese identificador."}

    libros.append({
        "id": nuevo_libro.id,
        "Titulo": nuevo_libro.titulo,
        "Autor": nuevo_libro.autor
    })
    return {"Libros": libros}


@app.put("/libros/{libro_id}")
def editar_libro(libro_id: str, datos_editados: Libro):
    if datos_editados.titulo.strip() == "" or datos_editados.autor.strip() == "":
        return {"mensaje": "El titulo y autor no pueden estar vacios."}

    for libro in libros:
        if libro["id"] == libro_id:
            libro["Titulo"] = datos_editados.titulo
            libro["Autor"] = datos_editados.autor
            return {"Libros": libros}

    return {"mensaje": "No existe un libro con ese identificador."}


@app.delete("/libros/{libro_id}")
def eliminar_libro(libro_id: str):
    for posicion, libro in enumerate(libros):
        if libro["id"] == libro_id:
            libros.pop(posicion)
            return {"Libros": libros}

    return {"mensaje": "No existe un libro con ese identificador."}
