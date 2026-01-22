# API del módulo de estudio y alistamiento

Este backend mínimo expone los endpoints necesarios para alimentar el kanban inicial de estudios.

## Instalación (desde Windows/WSL)

```bash
cd backend
python -m pip install -r requirements.txt
```

## Ejecución en modo desarrollo

```bash
cd backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

El servicio quedará disponible en `http://localhost:8000/api/studies`.

## Swagger UI

FastAPI incluye automáticamente documentación interactiva de la API en:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

Aquí puedes probar los endpoints directamente desde el navegador.

## Docker

Para ejecutar con Docker:
```bash
docker build -t gpi-backend .
docker run -p 8000:8000 gpi-backend
```

O usa `docker-compose up` desde la raíz del proyecto.

## Persistencia ligera

Este backend usa un almacenamiento en JSON en `backend/app/data.json` para persistir los `StudyCase` entre reinicios (implementación simple para desarrollo). El fichero se genera automáticamente al crear o actualizar estudios.

## Integración con Nuwee (mock)

Se agregó una integración mock en `backend/app/integrations/nuwee.py`. Al crear un estudio el backend realiza un intento de sincronización (best-effort) con Nuwee y guarda el resultado en memoria accesible desde la aplicación para propósitos de debug.

## Endpoints clave

- `GET /api/studies`: lista todos los casos creados (datos semilla).
- `POST /api/studies`: crea un nuevo estudio.
- `PATCH /api/studies/{id}/status`: actualiza el estado del caso.

Todos los endpoints son CORS-friendly para el frontend local (`localhost:5173`/`4173`).
