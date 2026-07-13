from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.constants import INCOME_SOURCES
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.schemas.income import IncomeCreate, IncomeResponse, IncomeUpdate
from app.services.income_service import IncomeService

router = APIRouter(prefix="/income", tags=["Income"])


@router.get("/sources", response_model=List[str])
def get_income_sources():
    return INCOME_SOURCES


@router.post("", response_model=IncomeResponse, status_code=201)
def create_income(
    data: IncomeCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return IncomeService.create(db, current_user, data)


@router.get("", response_model=List[IncomeResponse])
def list_income(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return IncomeService.list_for_user(db, current_user)


@router.patch("/{income_id}", response_model=IncomeResponse)
def update_income(
    income_id: str,
    data: IncomeUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return IncomeService.update(db, current_user, income_id, data)


@router.delete("/{income_id}", status_code=204)
def delete_income(
    income_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    IncomeService.delete(db, current_user, income_id)
