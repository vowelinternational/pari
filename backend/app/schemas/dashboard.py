from typing import List

from pydantic import BaseModel


class CategoryBreakdown(BaseModel):
    category: str
    total: float


class RecentTransaction(BaseModel):
    id: str
    type: str  # "income" | "expense"
    amount: float
    label: str
    date: str


class DashboardSummary(BaseModel):
    total_income: float
    total_expenses: float
    balance: float
    month_income: float
    month_expenses: float
    expense_breakdown: List[CategoryBreakdown]
    recent_transactions: List[RecentTransaction]
