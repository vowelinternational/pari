import uuid

from sqlalchemy import Column, Date, DateTime, Float, ForeignKey, String
from sqlalchemy.sql import func

from app.core.database import Base


class Income(Base):
    __tablename__ = "income"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    family_id = Column(String, ForeignKey("families.id"), nullable=True)

    amount = Column(Float, nullable=False)
    source = Column(String, nullable=False)
    description = Column(String, nullable=True)
    date = Column(Date, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
