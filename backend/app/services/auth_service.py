from typing import Optional

import bcrypt
from sqlalchemy.orm import Session

from app.models.user import User
from app.repositories.user_repository import UserRepository
from app.schemas.user import UserRegister


class AuthService:

    @staticmethod
    def hash_password(password: str) -> str:
        hashed = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt())
        return hashed.decode("utf-8")

    @staticmethod
    def verify_password(password: str, hashed_password: str) -> bool:
        return bcrypt.checkpw(password.encode("utf-8"), hashed_password.encode("utf-8"))

    @staticmethod
    def register_user(db: Session, user_data: UserRegister) -> Optional[User]:
        existing_user = UserRepository.get_by_email(db, user_data.email)
        if existing_user:
            return None

        new_user = User(
            full_name=user_data.full_name,
            email=user_data.email,
            password_hash=AuthService.hash_password(user_data.password),
        )
        return UserRepository.create(db, new_user)

    @staticmethod
    def authenticate_user(db: Session, email: str, password: str) -> Optional[User]:
        user = UserRepository.get_by_email(db, email)
        if not user or not AuthService.verify_password(password, user.password_hash):
            return None
        return user
