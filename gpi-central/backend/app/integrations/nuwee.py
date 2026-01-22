from __future__ import annotations

import logging
from typing import Any
import requests

from ..db import get_nuwee_credentials

logger = logging.getLogger("integrations.nuwee")


def sync_to_nuwee(study: Any) -> dict:
    """
    Sync a study to Nuwee using stored credentials in DB.
    Sends a POST to `/solicitud/store` with a minimal payload.
    Returns the remote response as dict or raises on failure.
    """
    creds = get_nuwee_credentials()
    if not creds:
        logger.warning("No Nuwee credentials configured")
        return {"status": "skipped", "reason": "no_credentials"}

    base_url = creds.get('base_url').rstrip('/')
    token = creds.get('token')
    identifier = creds.get('identifier')

    url = f"{base_url}/solicitud/store"
    headers = {
        'Authorization': f'Bearer {token}',
        'X-INMOBILIARIA-ID': identifier,
        'Content-Type': 'application/json',
    }

    payload = {
        'external_reference': getattr(study, 'id', None),
        'property_reference': getattr(study, 'property_reference', None),
        'tenant': {
            'first_name': getattr(study.tenant, 'first_name', None),
            'last_name': getattr(study.tenant, 'last_name', None),
            'phone': getattr(study.tenant, 'phone', None),
            'email': getattr(study.tenant, 'email', None),
        },
        'notes': getattr(study, 'notes', None),
    }

    try:
        resp = requests.put(url, json=payload, headers=headers, timeout=8)
        resp.raise_for_status()
        logger.info('Nuwee sync OK %s', resp.text)
        return {'status': 'ok', 'response': resp.json()}
    except requests.RequestException as exc:
        logger.exception('Nuwee sync failed')
        return {'status': 'error', 'reason': str(exc)}
