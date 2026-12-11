from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI(title="Digital Academy")
ROOT = Path(__file__).resolve().parent
COURSES = [
    {
        "name": "Python básico",
        "description": "Introducción a la programación",
        "price": 80,
        "icon": "Py",
        "image": "/img/python.svg"
    },
    {
        "name": "Diseño web",
        "description": "Fundamentos de HTML y CSS",
        "price": 90,
        "icon": "HTML",
        "image": "/img/diseno-web.svg"
    },
    {
        "name": "JavaScript",
        "description": "Programación en entorno cliente",
        "price": 110,
        "icon": "JS",
        "image": "/img/javascript.svg"
    },
    {
        "name": "Ciberseguridad",
        "description": "Fundamentos de seguridad informática",
        "price": 120,
        "icon": "🔒",
        "image": "/img/ciberseguridad.svg"
    },
    {
        "name": "Cloud Computing",
        "description": "Introducción a servicios en la nube",
        "price": 100,
        "icon": "☁",
        "image": "/img/cloud.svg"
    },
    {
        "name": "Bases de datos",
        "description": "Fundamentos de SQL",
        "price": 95,
        "icon": "SQL",
        "image": "/img/bases-de-datos.svg"
    }
]

app.mount("/img", StaticFiles(directory=ROOT / "img"), name="img")


@app.get("/")
def index():
    return FileResponse(ROOT / "index.html", media_type="text/html")


@app.get("/styles.css")
def stylesheet():
    return FileResponse(ROOT / "styles.css", media_type="text/css")


@app.get("/script.js")
def javascript():
    return FileResponse(ROOT / "script.js", media_type="text/javascript")


@app.get("/cursos")
def list_courses():
    return COURSES
