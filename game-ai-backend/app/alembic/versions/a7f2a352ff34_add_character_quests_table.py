"""Add character_quests table

Revision ID: a7f2a352ff34
Revises: 0572fad4da40
Create Date: 2026-07-08 05:36:31.320551

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'a7f2a352ff34'
down_revision: Union[str, None] = '0572fad4da40'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
        CREATE TABLE character_quests (
            id SERIAL PRIMARY KEY,
            character_id INTEGER REFERENCES characters(id) ON DELETE CASCADE,
            quest_id INTEGER REFERENCES quests(id) ON DELETE CASCADE,
            is_completed BOOLEAN DEFAULT FALSE,
            accepted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            completed_at TIMESTAMP
        )
    """)

def downgrade() -> None:
    op.execute("DROP TABLE character_quests")
