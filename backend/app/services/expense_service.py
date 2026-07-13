from typing import List, Optional

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.expense import Expense
from app.models.user import User
from app.repositories.expense_repository import ExpenseRepository
from app.schemas.expense import ExpenseCreate, ExpenseUpdate


class ExpenseService:

    @staticmethod
    def create(db: Session, user: User, data: ExpenseCreate) -> Expense:
        expense = Expense(
            user_id=user.id,
            family_id=user.family_id,
            amount=data.amount,
            category=data.category,
            description=data.description,
            date=data.date,
        )
        return ExpenseRepository.create(db, expense)

    @staticmethod
    def list_for_user(db: Session, user: User) -> List[Expense]:
        return ExpenseRepository.list_for_scope(db, user.id, user.family_id)

    @staticmethod
    def update(db: Session, user: User, expense_id: str, data: ExpenseUpdate) -> Expense:
        expense = ExpenseRepository.get_by_id(db, expense_id)
        ExpenseService._ensure_owned(expense, user)

        for field, value in data.model_dump(exclude_unset=True).items():
            setattr(expense, field, value)

        return ExpenseRepository.update(db, expense)

    @staticmethod
    def delete(db: Session, user: User, expense_id: str) -> None:
        expense = ExpenseRepository.get_by_id(db, expense_id)
        ExpenseService._ensure_owned(expense, user)
        ExpenseRepository.delete(db, expense)

    @staticmethod
    def _ensure_owned(expense: Optional[Expense], user: User) -> None:
        if expense is None:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Expense record not found.")
        if expense.user_id != user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You can only edit or delete expense records you created.",
            )
