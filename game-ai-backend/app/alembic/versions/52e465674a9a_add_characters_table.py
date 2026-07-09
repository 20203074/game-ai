"""Add characters table

Revision ID: 52e465674a9a
Revises: 70a76d3a6a6c
Create Date: 2026-07-08 02:45:53.708433

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '52e465674a9a'
down_revision: Union[str, None] = '70a76d3a6a6c'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # 캐릭터 테이블 생성 쿼리
    op.execute("""
        CREATE TABLE characters (
            id SERIAL PRIMARY KEY,
            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
            nickname VARCHAR(255) UNIQUE NOT NULL,
            level INTEGER DEFAULT 1,
            gold INTEGER DEFAULT 0,
            hp INTEGER DEFAULT 100,
            mp INTEGER DEFAULT 50,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

def downgrade() -> None:
    op.execute("DROP TABLE characters")