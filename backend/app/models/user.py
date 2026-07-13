import uuid

from sqlalchemy import Boolean, Column, DateTime, ForeignKey, String
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.core.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))

    full_name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False, index=True)
    password_hash = Column(String, nullable=False)

    auth_provider = Column(String, default="email")
    google_id = Column(String, nullable=True)
    profile_picture = Column(String, nullable=True)

    currency = Column(String, default="INR")
    country = Column(String, nullable=True)
    is_verified = Column(Boolean, default=False)

    family_id = Column(String, ForeignKey("families.id"), nullable=True)
    family = relationship("Family", back_populates="members", foreign_keys=[family_id])

    created_at = Column(DateTime(timezone=True), server_default=func.now())
