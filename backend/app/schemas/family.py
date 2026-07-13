from datetime import datetime
from typing import List

from pydantic import BaseModel


class FamilyCreate(BaseModel):
    name: str


class FamilyJoin(BaseModel):
    invite_code: str


class FamilyMember(BaseModel):
    id: str
    full_name: str
    email: str

    class Config:
        from_attributes = True


class FamilyResponse(BaseModel):
    id: str
    name: str
    invite_code: str
    owner_id: str
    created_at: datetime
    members: List[FamilyMember] = []

    class Config:
        from_attributes = True
