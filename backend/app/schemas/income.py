from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, Field


class IncomeCreate(BaseModel):
    amount: float = Field(gt=0)
    source: str
    description: Optional[str] = None
    date: date


class IncomeUpdate(BaseModel):
    amount: Optional[float] = Field(default=None, gt=0)
    source: Optional[str] = None
    description: Optional[str] = None
    date: Optional[date] = None


class IncomeResponse(BaseModel):
    id: str
    user_id: str
    amount: float
    source: str
    description: Optional[str] = None
    date: date
    created_at: datetime

    class Config:
        from_attributes = True
