from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.constants import EXPENSE_CATEGORIES
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.schemas.expense import ExpenseCreate, ExpenseResponse, ExpenseUpdate
from app.services.expense_service import ExpenseService

router = APIRouter(prefix="/expenses", tags=["Expenses"])


@router.get("/categories", response_model=List[str])
def get_expense_categories():
    return EXPENSE_CATEGORIES


@router.post("", response_model=ExpenseResponse, status_code=201)
def create_expense(
    data: ExpenseCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return ExpenseService.create(db, current_user, data)


@router.get("", response_model=List[ExpenseResponse])
def list_expenses(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return ExpenseService.list_for_user(db, current_user)


@router.patch("/{expense_id}", response_model=ExpenseResponse)
def update_expense(
    expense_id: str,
    data: ExpenseUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return ExpenseService.update(db, current_user, expense_id, data)


@router.delete("/{expense_id}", status_code=204)
def delete_expense(
    expense_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    ExpenseService.delete(db, current_user, expense_id)
