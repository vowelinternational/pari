from typing import List, Optional

from sqlalchemy.orm import Session

from app.models.income import Income


class IncomeRepository:

    @staticmethod
    def create(db: Session, income: Income) -> Income:
        db.add(income)
        db.commit()
        db.refresh(income)
        return income

    @staticmethod
    def get_by_id(db: Session, income_id: str) -> Optional[Income]:
        return db.query(Income).filter(Income.id == income_id).first()

    @staticmethod
    def list_for_scope(db: Session, user_id: str, family_id: Optional[str]) -> List[Income]:
        query = db.query(Income)
        if family_id:
            query = query.filter(Income.family_id == family_id)
        else:
            query = query.filter(Income.user_id == user_id, Income.family_id.is_(None))
        return query.order_by(Income.date.desc()).all()

    @staticmethod
    def update(db: Session, income: Income) -> Income:
        db.commit()
        db.refresh(income)
        return income

    @staticmethod
    def delete(db: Session, income: Income) -> None:
        db.delete(income)
        db.commit()
