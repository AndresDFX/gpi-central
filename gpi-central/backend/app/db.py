from __future__ import annotations

import os
from typing import Optional

from sqlalchemy import (
    Table,
    Column,
    Integer,
    Text,
    MetaData,
    create_engine,
    select,
    insert,
)

DATABASE_URL = os.environ.get('DATABASE_URL', 'postgresql://postgres:postgres@postgres:5432/gpidb')

engine = create_engine(DATABASE_URL)
metadata = MetaData()

nuwee_credentials = Table(
    'nuwee_credentials',
    metadata,
    Column('id', Integer, primary_key=True),
    Column('token', Text, nullable=False),
    Column('identifier', Text, nullable=False),
    Column('base_url', Text, nullable=False),
    Column('allowed_ip', Text, nullable=True),
)


def init_db() -> None:
    metadata.create_all(engine)
    # ensure at least one credentials row exists from env
    ensure_credentials_from_env()


def get_nuwee_credentials() -> Optional[dict]:
    with engine.connect() as conn:
        row = conn.execute(select(nuwee_credentials)).first()
        if not row:
            return None
        return dict(row._mapping)


def ensure_credentials_from_env() -> None:
    token = os.environ.get('NUWEE_TOKEN')
    identifier = os.environ.get('NUWEE_IDENTIFIER')
    base_url = os.environ.get('NUWEE_BASE_URL', 'https://api.nuwwe.com/api')
    if not token or not identifier:
        return
    if get_nuwee_credentials() is None:
        with engine.connect() as conn:
            conn.execute(
                insert(nuwee_credentials).values(token=token, identifier=identifier, base_url=base_url)
            )
            conn.commit()
