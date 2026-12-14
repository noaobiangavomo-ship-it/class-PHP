from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles


app = FastAPI(title="Digital Academy")

ROOT = Path(__file__).resolve().parent

cursos = [
    {
        "nombre": "Python básico",
        "descripcion": "Introducción a la programación con Python.",
        "precio": 80,
        "icono": "Py",
        "imagen": "/img/py.jpeg",
    },
    {
        "nombre": "Diseño web",
        "descripcion": "Aprende los fundamentos de HTML y CSS.",
        "precio": 90,
        "icono": "Web",
        "imagen": "/img/diseóweb.jpeg",
    },
    {
        "nombre": "JavaScript",
        "descripcion": "Programación en el entorno del navegador.",
        "precio": 110,
        "icono": "JS",
        "imagen": "/img/js.png",
    },
    {
        "nombre": "Ciberseguridad",
        "descripcion": "Conoce los fundamentos de la seguridad informática.",
        "precio": 120,
        "icono": "Seg",
        "imagen": "/img/ciberseguridad.jpeg",
    },
    {
        "nombre": "Cloud Computing",
        "descripcion": "Introducción a los servicios y plataformas en la nube.",
        "precio": 100,
        "icono": "Cloud",
        "imagen": "/img/cloudcomputing.jpeg",
    },
    {
        "nombre": "Bases de datos",
        "descripcion": "Fundamentos de SQL y diseño de bases de datos.",
        "precio": 95,
        "icono": "SQL",
        "imagen": "/img/basedatos.jpeg",
    },
]

app.mount("/img", StaticFiles(directory=ROOT / "img"), name="img")


@app.get("/")
def inicio():
    return FileResponse(ROOT / "index.html", media_type="text/html")


@app.get("/styles.css")
def estilos():
    return FileResponse(ROOT / "styles.css", media_type="text/css")


@app.get("/script.js")
def javascript():
    return FileResponse(ROOT / "script.js", media_type="text/javascript")


@app.get("/cursos")
def listar_cursos():
    return cursos