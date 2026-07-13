from typing import Optional

from sqlalchemy.orm import Session

from app.models.family import Family
from app.models.user import User
from app.repositories.family_repository import FamilyRepository
from app.repositories.user_repository import UserRepository


class FamilyService:

    @staticmethod
    def create_family(db: Session, owner: User, name: str) -> Family:
        family = Family(name=name, owner_id=owner.id)
        family = FamilyRepository.create(db, family)

        owner.family_id = family.id
        UserRepository.update(db, owner)

        db.refresh(family)
        return family

    @staticmethod
    def join_family(db: Session, user: User, invite_code: str) -> Optional[Family]:
        family = FamilyRepository.get_by_invite_code(db, invite_code.strip().upper())
        if not family:
            return None

        user.family_id = family.id
        UserRepository.update(db, user)

        db.refresh(family)
        return family

    @staticmethod
    def get_current_family(db: Session, user: User) -> Optional[Family]:
        if not user.family_id:
            return None
        return FamilyRepository.get_by_id(db, user.family_id)
