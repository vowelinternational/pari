from typing import List, Optional

from sqlalchemy.orm import Session

from app.models.expense import Expense


class ExpenseRepository:

    @staticmethod
    def create(db: Session, expense: Expense) -> Expense:
        db.add(expense)
        db.commit()
        db.refresh(expense)
        return expense

    @staticmethod
    def get_by_id(db: Session, expense_id: str) -> Optional[Expense]:
        return db.query(Expense).filter(Expense.id == expense_id).first()

    @staticmethod
    def list_for_scope(db: Session, user_id: str, family_id: Optional[str]) -> List[Expense]:
        query = db.query(Expense)
        if family_id:
            query = query.filter(Expense.family_id == family_id)
        else:
            query = query.filter(Expense.user_id == user_id, Expense.family_id.is_(None))
        return query.order_by(Expense.date.desc()).all()

    @staticmethod
    def update(db: Session, expense: Expense) -> Expense:
        db.commit()
        db.refresh(expense)
        return expense

    @staticmethod
    def delete(db: Session, expense: Expense) -> None:
        db.delete(expense)
        db.commit()
