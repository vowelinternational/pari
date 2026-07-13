from collections import defaultdict
from datetime import date

from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.dashboard import CategoryBreakdown, DashboardSummary, RecentTransaction
from app.services.expense_service import ExpenseService
from app.services.income_service import IncomeService


def build_dashboard_summary(db: Session, user: User) -> DashboardSummary:
    incomes = IncomeService.list_for_user(db, user)
    expenses = ExpenseService.list_for_user(db, user)

    total_income = sum(i.amount for i in incomes)
    total_expenses = sum(e.amount for e in expenses)

    today = date.today()
    month_income = sum(i.amount for i in incomes if i.date.month == today.month and i.date.year == today.year)
    month_expenses = sum(e.amount for e in expenses if e.date.month == today.month and e.date.year == today.year)

    breakdown_map = defaultdict(float)
    for e in expenses:
        breakdown_map[e.category] += e.amount
    breakdown = [
        CategoryBreakdown(category=cat, total=round(total, 2))
        for cat, total in sorted(breakdown_map.items(), key=lambda kv: kv[1], reverse=True)
    ]

    transactions = [
        RecentTransaction(id=i.id, type="income", amount=i.amount, label=i.source, date=i.date.isoformat())
        for i in incomes
    ] + [
        RecentTransaction(id=e.id, type="expense", amount=e.amount, label=e.category, date=e.date.isoformat())
        for e in expenses
    ]
    transactions.sort(key=lambda t: t.date, reverse=True)

    return DashboardSummary(
        total_income=round(total_income, 2),
        total_expenses=round(total_expenses, 2),
        balance=round(total_income - total_expenses, 2),
        month_income=round(month_income, 2),
        month_expenses=round(month_expenses, 2),
        expense_breakdown=breakdown,
        recent_transactions=transactions[:8],
    )
