from typing import List

from pydantic import BaseModel


class InsightsResponse(BaseModel):
    mode: str  # "ai" | "rule-based"
    insights: List[str]
