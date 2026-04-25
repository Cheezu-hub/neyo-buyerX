import json
import os
import groq

BUYERS_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "data", "buyers.json")

with open(BUYERS_PATH, "r") as f:
    BUYERS = json.load(f)


def _get_client():
    api_key = os.environ.get("GROQ_API_KEY")
    if not api_key:
        raise ValueError("GROQ_API_KEY not found in environment")
    return groq.Groq(api_key=api_key)


async def match_buyers(exporter: dict) -> tuple[list[dict], int, list[str]]:
    """
    AI-powered buyer matching with dual scoring, risk analysis,
    conversion intelligence, and follow-up planning.
    Returns (matches, readiness_score, readiness_gaps).
    """
    client = _get_client()
    buyers_text = json.dumps(BUYERS, indent=2)
    exporter_text = json.dumps(exporter, indent=2)

    prompt = f"""You are the world's best international trade AI advisor specializing in Indian exports.

## Exporter Profile:
{exporter_text}

## Buyer Database (20 buyers):
{buyers_text}

## Your Task:
Score EVERY buyer against the exporter and return the TOP 5 best matches.

### MATCH SCORE (0-100): Measures product-market fit.
- Product fit (30 pts): Does buyer source this product/category?
- Volume compatibility (20 pts): Can exporter meet buyer's typical order size?
- Region alignment (15 pts): Is buyer in exporter's target regions?
- Certification match (20 pts): Does exporter have required certifications?
- Buyer intent signals (15 pts): How active/ready is this buyer?
CRITICAL: If a mandatory certification is missing, cap the Match Score at maximum 60 and explicitly label it a BLOCKER in the risk_alerts.

### CONVERSION SCORE (0-100): Measures likelihood to close a deal.
- Buyer urgency level (25 pts): High/Medium/Low urgency signal
- Ease of doing business (20 pts): Payment terms, lead time, process complexity
- Trust score of buyer (15 pts): Reliability signal
- Risk factor count (20 pts): Fewer blockers = higher score
- Timing / seasonal demand (20 pts): Is now a good time to contact?

### RISK ALERTS: Identify real deal risks for THIS specific exporter-buyer pair.
- BLOCKER: Will likely kill the deal if not resolved (e.g. missing mandatory cert)
- FRICTION: Will slow or complicate the deal (e.g. long payment terms, complex docs)
- INFO: Useful context the exporter should know before contacting

### WHY NOW: One sharp, specific sentence explaining why this buyer is ready RIGHT NOW.
Use their intent signals, urgency, market timing, or recent activity.

### FOLLOW UP PLAN: Practical outreach timeline.

### EXPORTER READINESS: Score 0-100 how ready this exporter is for their target market.
Also list 2-4 specific gaps to improve.

Return ONLY valid JSON. No explanation text outside JSON.

{{
  "matches": [
    {{
      "buyer_id": <number>,
      "company_name": "<string>",
      "country": "<string>",
      "region": "<string>",
      "match_score": <number 0-100>,
      "conversion_score": <number 0-100>,
      "trust_score": <number from buyer data>,
      "why_now": "<one sharp sentence, specific to this buyer's signals>",
      "risk_alerts": [
        {{
          "type": "<BLOCKER | FRICTION | INFO>",
          "message": "<specific, actionable risk for this exporter-buyer pair>"
        }}
      ],
      "products_seeking": ["<string>"],
      "typical_order_size": "<string>",
      "certifications_required": ["<string>"],
      "intent_signals": ["<string>"],
      "payment_terms": "<string>",
      "match_reasons": [
        "<specific reason 1 — why this buyer fits>",
        "<specific reason 2 — volume/capacity match>",
        "<specific reason 3 — timing/strategic fit>"
      ],
      "recommended_action": "<one concrete, specific first step to contact this buyer>",
      "follow_up_plan": {{
        "day_1": "<Day 1 action: what to send/say>",
        "day_5": "<Day 5 action: what to follow up with>",
        "day_10": "<Day 10 action: final push approach>"
      }}
    }}
  ],
  "readiness_score": <number 0-100>,
  "readiness_gaps": [
    "<specific gap 1>",
    "<specific gap 2>",
    "<specific gap 3>"
  ]
}}

Return exactly 5 objects in matches array, sorted by match_score descending.
"""

    chat_completion = client.chat.completions.create(
        messages=[{"role": "user", "content": prompt}],
        model="llama-3.3-70b-versatile",
        temperature=0.2,
        response_format={"type": "json_object"}
    )
    raw = chat_completion.choices[0].message.content.strip()

    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
        raw = raw.strip()
    if raw.endswith("```"):
        raw = raw[:-3].strip()

    data = json.loads(raw)
    matches = data.get("matches", [])
    readiness_score = data.get("readiness_score", 70)
    readiness_gaps = data.get("readiness_gaps", [])

    return matches, readiness_score, readiness_gaps
