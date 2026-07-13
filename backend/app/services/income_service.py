from datetime import date as date_type
from typing import List, Optional

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.income import Income
from app.models.user import User
from app.repositories.income_repository import IncomeRepository
from app.schemas.income import IncomeCreate, IncomeUpdate


class IncomeService:

    @staticmethod
    def create(db: Session, user: User, data: IncomeCreate) -> Income:
        income = Income(
            user_id=user.id,
            family_id=user.family_id,
            amount=data.amount,
            source=data.source,
            description=data.description,
            date=data.date,
        )
        return IncomeRepository.create(db, income)

    @staticmethod
    def list_for_user(db: Session, user: User) -> List[Income]:
        return IncomeRepository.list_for_scope(db, user.id, user.family_id)

    @staticmethod
    def update(db: Session, user: User, income_id: str, data: IncomeUpdate) -> Income:
        income = IncomeRepository.get_by_id(db, income_id)
        IncomeService._ensure_owned(income, user)

        for field, value in data.model_dump(exclude_unset=True).items():
            setattr(income, field, value)

        return IncomeRepository.update(db, income)

    @staticmethod
    def delete(db: Session, user: User, income_id: str) -> None:
        income = IncomeRepository.get_by_id(db, income_id)
        IncomeService._ensure_owned(income, user)
        IncomeRepository.delete(db, income)

    @staticmethod
    def _ensure_owned(income: Optional[Income], user: User) -> None:
        if income is None:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Income record not found.")
        if income.user_id != user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You can only edit or delete income records you created.",
            )
