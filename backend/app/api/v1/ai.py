from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.schemas.ai import InsightsResponse
from app.services.ai_service import generate_insights
from app.services.dashboard_service import build_dashboard_summary

router = APIRouter(prefix="/ai", tags=["AI Insights"])


@router.get("/insights", response_model=InsightsResponse)
def get_insights(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    summary = build_dashboard_summary(db, current_user)
    return generate_insights(summary.total_income, summary.total_expenses, summary.expense_breakdown)
