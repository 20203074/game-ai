"""Add equipment slots to characters

Revision ID: cd187b0460c0
Revises: a7f2a352ff34
Create Date: 2026-07-08 05:40:23.555483

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'cd187b0460c0'
down_revision: Union[str, None] = 'a7f2a352ff34'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # 캐릭터 테이블에 무기와 방어구 장착 슬롯 추가 (items 테이블 참조)
    op.execute("""
        ALTER TABLE characters 
        ADD COLUMN equipped_weapon INTEGER REFERENCES items(id) ON DELETE SET NULL,
        ADD COLUMN equipped_armor INTEGER REFERENCES items(id) ON DELETE SET NULL
    """)

def downgrade() -> None:
    op.execute("""
        ALTER TABLE characters 
        DROP COLUMN equipped_weapon,
        DROP COLUMN equipped_armor
    """)
