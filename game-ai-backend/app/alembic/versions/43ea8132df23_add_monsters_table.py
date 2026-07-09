"""Add monsters table

Revision ID: 43ea8132df23
Revises: 52e465674a9a
Create Date: 2026-07-08 05:21:08.383080

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '43ea8132df23'
down_revision: Union[str, None] = '52e465674a9a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
        CREATE TABLE monsters (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) UNIQUE NOT NULL,
            level INTEGER DEFAULT 1,
            hp INTEGER NOT NULL,
            mp INTEGER NOT NULL,
            gold_reward INTEGER DEFAULT 0,
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

def downgrade() -> None:
    op.execute("DROP TABLE monsters")
