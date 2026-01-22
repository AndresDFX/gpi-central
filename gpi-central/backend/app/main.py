from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .models import StudyCaseCreate, StudyStatusUpdate
from .storage import (
    create_study,
    get_all_studies,
    get_study_by_id,
    update_study_status,
)
from .integrations.nuwee import sync_to_nuwee
from .db import init_db

app = FastAPI(
    title='gpi-central estudio',
    version='0.1.0',
    description='API ligera para administrar estudios de arriendo en el módulo de alistamiento.',
)


@app.on_event('startup')
def startup_event():
    # initialize database/tables and load credentials from env if provided
    try:
        init_db()
    except Exception:
        pass

app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:5173', 'http://localhost:4173', 'http://127.0.0.1:5173', 'http://localhost'],
    allow_methods=['GET', 'POST', 'PATCH'],
    allow_headers=['*'],
)


@app.get('/api/studies')
async def list_studies():
    return get_all_studies()


@app.get('/api/studies/{study_id}')
async def retrieve_study(study_id: str):
    study = get_study_by_id(study_id)
    if not study:
        raise HTTPException(status_code=404, detail='Estudio no encontrado')
    return study


@app.post('/api/studies', status_code=201)
async def create_new_study(payload: StudyCaseCreate):
    case = create_study(payload)
    # attempt best-effort sync to Nuwee (non-blocking could be implemented later)
    try:
        result = sync_to_nuwee(case)
        app.extra = getattr(app, 'extra', {})
        app.extra.setdefault('nuwee_sync', {})
        app.extra['nuwee_sync'][case.id] = result
    except Exception:
        pass
    return case


@app.patch('/api/studies/{study_id}/status')
async def patch_status(study_id: str, payload: StudyStatusUpdate):
    try:
        return update_study_status(study_id, payload.status)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
