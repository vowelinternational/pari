from typing import Optional

from sqlalchemy.orm import Session

from app.models.family import Family


class FamilyRepository:

    @staticmethod
    def get_by_id(db: Session, family_id: str) -> Optional[Family]:
        return db.query(Family).filter(Family.id == family_id).first()

    @staticmethod
    def get_by_invite_code(db: Session, invite_code: str) -> Optional[Family]:
        return db.query(Family).filter(Family.invite_code == invite_code).first()

    @staticmethod
    def create(db: Session, family: Family) -> Family:
        db.add(family)
        db.commit()
        db.refresh(family)
        return family
