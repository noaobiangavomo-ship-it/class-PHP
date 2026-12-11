# Digital Academy

Catálogo de cursos de formación tecnológica · Equipo 06 · 2.º DAW · Curso 2026/27
Stack: HTML5, CSS, JavaScript, Python y FastAPI.

## Ejecutar en Windows (PowerShell)

Desde la carpeta `Equipo06_DIGITAL_ACADEMY`:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --port 8001
```

Si PowerShell bloquea la activación del entorno, ejecuta antes:
`Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`

Abre http://localhost:8001 en el navegador. Para detener el servidor, pulsa Ctrl+C.

## Rutas

| Ruta | Respuesta |
|---|---|
| `GET /` | Página principal (HTML) |
| `GET /styles.css` | Hoja de estilos (CSS) |
| `GET /script.js` | Lógica del cliente (JavaScript) |
| `GET /cursos` | Catálogo de seis cursos (JSON) |
| `GET /img/...` | Ilustraciones locales del catálogo (SVG) |

## Notas

- El catálogo se carga con `fetch('/cursos')`; no funciona abriendo `index.html` directamente como archivo.
- El formulario valida nombre, descripción y precio numérico, y muestra los datos sin recargar. No guarda cursos.
- Las ilustraciones de `img/` son SVG propios del proyecto; no dependen de conexión a Internet.
