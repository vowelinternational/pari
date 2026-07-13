from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.repositories.user_repository import UserRepository
from app.schemas.family import FamilyCreate, FamilyJoin, FamilyResponse
from app.services.family_service import FamilyService

router = APIRouter(prefix="/family", tags=["Family"])


@router.post("/create", response_model=FamilyResponse, status_code=status.HTTP_201_CREATED)
def create_family(
    data: FamilyCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if current_user.family_id:
        raise HTTPException(status_code=400, detail="You're already part of a family. Leave it before creating a new one.")

    family = FamilyService.create_family(db, current_user, data.name)
    family.members = UserRepository.list_by_family(db, family.id)
    return family


@router.post("/join", response_model=FamilyResponse)
def join_family(
    data: FamilyJoin,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if current_user.family_id:
        raise HTTPException(status_code=400, detail="You're already part of a family. Leave it before joining another.")

    family = FamilyService.join_family(db, current_user, data.invite_code)
    if family is None:
        raise HTTPException(status_code=404, detail="No family found with that invite code.")

    family.members = UserRepository.list_by_family(db, family.id)
    return family


@router.get("/me", response_model=FamilyResponse)
def get_my_family(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    family = FamilyService.get_current_family(db, current_user)
    if family is None:
        raise HTTPException(status_code=404, detail="You're not part of a family yet.")

    family.members = UserRepository.list_by_family(db, family.id)
    return family
