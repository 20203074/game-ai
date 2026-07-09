"""Add quests table

Revision ID: 138ed3f82e53
Revises: ddc974362aae
Create Date: 2026-07-08 05:31:37.497205

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '138ed3f82e53'
down_revision: Union[str, None] = 'ddc974362aae'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
        CREATE TABLE quests (
            id SERIAL PRIMARY KEY,
            title VARCHAR(255) UNIQUE NOT NULL,
            target_monster VARCHAR(255) NOT NULL,
            target_count INTEGER DEFAULT 5,
            reward_gold INTEGER DEFAULT 0,
            story_context TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

def downgrade() -> None:
    op.execute("DROP TABLE quests")
