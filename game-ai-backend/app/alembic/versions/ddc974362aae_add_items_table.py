"""Add items table

Revision ID: ddc974362aae
Revises: 43ea8132df23
Create Date: 2026-07-08 05:28:57.719435

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'ddc974362aae'
down_revision: Union[str, None] = '43ea8132df23'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
        CREATE TABLE items (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) UNIQUE NOT NULL,
            item_type VARCHAR(50) NOT NULL, -- 'EQUIPMENT', 'CONSUMABLE', 'ETC' 등
            atk_bonus INTEGER DEFAULT 0,
            def_bonus INTEGER DEFAULT 0,
            hp_bonus INTEGER DEFAULT 0,
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

def downgrade() -> None:
    op.execute("DROP TABLE items")
