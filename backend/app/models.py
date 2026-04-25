from pydantic import BaseModel
from typing import Optional


class ExporterProfile(BaseModel):
    company_name: Optional[str] = "Your Company"
    product_name: str
    category: str
    export_volume: str          # small / medium / large
    certifications: list[str]   # e.g. ["ISO 9001", "organic"]
    target_regions: list[str]   # e.g. ["Europe", "Middle East"]
    company_size: str           # small / medium / large


class RiskAlert(BaseModel):
    type: str   # BLOCKER | FRICTION | INFO
    message: str


class BuyerMatch(BaseModel):
    buyer_id: int
    company_name: str
    country: str
    region: str
    match_score: int
    conversion_score: int
    trust_score: int
    why_now: str
    risk_alerts: list[RiskAlert]
    products_seeking: list[str]
    typical_order_size: str
    certifications_required: list[str]
    intent_signals: list[str]
    payment_terms: str
    match_reasons: list[str]
    recommended_action: str
    follow_up_plan: Optional[dict] = None


class MatchResponse(BaseModel):
    matches: list[dict]
    total_buyers_evaluated: int
    readiness_score: Optional[int] = None
    readiness_gaps: Optional[list[str]] = []


class OutreachRequest(BaseModel):
    exporter_name: str
    product_name: str
    buyer_company: str
    buyer_country: str
    why_now: str
    buyer_certifications: Optional[list[str]] = []
    match_score: Optional[int] = None


class ReadinessRequest(BaseModel):
    exporter: ExporterProfile
    target_region: str
