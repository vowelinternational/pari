from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.ai import router as ai_router
from app.api.v1.auth import router as auth_router
from app.api.v1.dashboard import router as dashboard_router
from app.api.v1.expenses import router as expenses_router
from app.api.v1.family import router as family_router
from app.api.v1.income import router as income_router
from app.api.v1.users import router as users_router
from app.core.config import settings
from app.core.database import Base, engine

# Import models so SQLAlchemy knows about every table before create_all runs.
from app.models.expense import Expense  # noqa: F401
from app.models.family import Family  # noqa: F401
from app.models.income import Income  # noqa: F401
from app.models.user import User  # noqa: F401

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description=settings.DESCRIPTION,
    version=settings.VERSION,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/api/v1")
app.include_router(users_router, prefix="/api/v1")
app.include_router(family_router, prefix="/api/v1")
app.include_router(income_router, prefix="/api/v1")
app.include_router(expenses_router, prefix="/api/v1")
app.include_router(dashboard_router, prefix="/api/v1")
app.include_router(ai_router, prefix="/api/v1")


@app.get("/")
def root():
    return {"message": "Welcome to PARI 🚀", "status": "Running", "version": settings.VERSION}


@app.get("/health")
def health():
    return {"status": "healthy"}
