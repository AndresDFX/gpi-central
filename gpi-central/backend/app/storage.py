from __future__ import annotations

import json
from datetime import datetime, timedelta
from pathlib import Path
from random import randint
from uuid import uuid4

from .models import (
    DocumentRequirement,
    StudyCase,
    StudyCaseCreate,
    StudyStatus,
    TenantInfo,
)

DATA_FILE = Path(__file__).parent / 'data.json'

STUDY_CASES: list[StudyCase] = []


def _base_documents() -> list[DocumentRequirement]:
    base_names = [
        'Cédula del inquilino',
        'Certificado de tradición',
        'Recibo servicios públicos',
        'Certificación bancaria',
    ]
    now = datetime.utcnow()

    return [
        DocumentRequirement(name=name, received=randint(0, 1) == 1, last_updated=now - timedelta(days=randint(0, 3)))
        for name in base_names
    ]


def _sample_tenant(index: int) -> TenantInfo:
    return TenantInfo(
        first_name=f'Cliente {index}',
        last_name='Millán',
        phone=f'+57 300 000 00{index}',
        email=f'cliente{index}@example.com',
    )


def _save_to_disk() -> None:
    try:
        raw = [case.model_dump_json() for case in STUDY_CASES]
        DATA_FILE.write_text(json.dumps(raw))
    except Exception:
        # best-effort; do not break main flow
        pass


def _load_from_disk() -> None:
    if not DATA_FILE.exists():
        return
    try:
        raw = json.loads(DATA_FILE.read_text())
        STUDY_CASES.clear()
        for item in raw:
            # Pydantic v2: parse raw json string
            case = StudyCase.model_validate_json(item)
            STUDY_CASES.append(case)
    except Exception:
        # ignore malformed data
        return


def get_all_studies() -> list[StudyCase]:
    return STUDY_CASES


def get_study_by_id(study_id: str) -> StudyCase | None:
    return next((case for case in STUDY_CASES if case.id == study_id), None)


def create_study(payload: StudyCaseCreate) -> StudyCase:
    now = datetime.utcnow()
    case = StudyCase(
        id=str(uuid4()),
        negotiation_type=payload.negotiation_type,
        property_name=payload.property_name,
        property_reference=payload.property_reference,
        rent_amount=payload.rent_amount,
        agent_assigned=payload.agent_assigned,
        tenant=payload.tenant,
        status='CREATED',
        documents=_base_documents(),
        payment_confirmed=False,
        created_at=now,
        updated_at=now,
        last_interaction='Solicitud registrada en el tablero',
        notes=payload.notes,
    )
    STUDY_CASES.insert(0, case)
    _save_to_disk()
    return case


def update_study_status(study_id: str, status: StudyStatus) -> StudyCase:
    study = get_study_by_id(study_id)
    if not study:
        raise ValueError(f'Estudio {study_id} no encontrado')

    study.status = status
    study.updated_at = datetime.utcnow()
    study.last_interaction = f'Se movió a {status}'

    if status == 'APPROVED':
        study.payment_confirmed = True
    elif status in {'WAITING_PAYMENT', 'WAITING_DOCUMENTS'}:
        study.payment_confirmed = False

    _save_to_disk()
    return study


def load_seed_data() -> None:
    # load from disk first
    _load_from_disk()
    if STUDY_CASES:
        return

    now = datetime.utcnow()

    for idx, status in enumerate(['CREATED', 'WAITING_DOCUMENTS', 'WAITING_PAYMENT', 'APPROVED', 'REJECTED'], start=1):
        STUDY_CASES.append(
            StudyCase(
                id=str(uuid4()),
                negotiation_type='NUEVO_INGRESO' if idx % 2 == 0 else 'VENCIDO',
                property_name=f'Oficina Central {idx}',
                property_reference=f'GPI-{100 + idx}',
                rent_amount=2500000 + idx * 150000,
                agent_assigned=f'Asesor {idx}',
                tenant=_sample_tenant(idx),
                status=status,  # type: ignore[arg-type]
                documents=_base_documents(),
                payment_confirmed=status in {'APPROVED'},
                created_at=now - timedelta(days=idx),
                updated_at=now - timedelta(days=idx - 1),
                last_interaction='Generado para demostración',
                notes='Caso semilla para tablero inicial',
            )
        )
    _save_to_disk()


load_seed_data()
