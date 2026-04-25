import json
import os
import groq


TONE_MAP = {
    "Germany": "formal and precise — reference specific product specs and compliance; avoid small talk",
    "France": "professional with a subtle warmth — mention quality and French culinary tradition if relevant",
    "UAE": "warm professional — build rapport first, mention Halal compliance if relevant, use respectful language",
    "Saudi Arabia": "very respectful and formal — acknowledge the business relationship's importance; never rush",
    "Japan": "highly respectful, structured, formal — acknowledge quality standards; propose a long-term relationship",
    "United States": "direct, confident, and concise — lead with value proposition; use clear CTA",
    "Canada": "friendly-professional — similar to US but warmer; mention sustainability if relevant",
    "United Kingdom": "polite, professional, understated — avoid over-selling; let quality speak",
    "Netherlands": "direct and sustainability-conscious — lead with eco/fair trade credentials",
    "Italy": "refined and appreciative of artistry — mention craftsmanship, aesthetics, and design quality",
    "Australia": "casual-professional — straightforward; mention reliability and quality directly",
    "Vietnam": "professional and technically specific — lead with specs and pricing competitiveness",
    "Kenya": "friendly and partnership-focused — emphasize long-term relationship and AfCFTA opportunity",
}

DEFAULT_TONE = "professional and clear — personalize to buyer's business context"


def _get_client():
    api_key = os.environ.get("GROQ_API_KEY")
    if not api_key:
        raise ValueError("GROQ_API_KEY not found in environment")
    return groq.Groq(api_key=api_key)


async def generate_outreach(req: dict) -> dict:
    """
    Generates a 3-email outreach sequence (cold, follow-up, final reminder)
    with culturally appropriate tone per buyer country.
    """
    client = _get_client()
    tone = TONE_MAP.get(req.get("buyer_country", ""), DEFAULT_TONE)
    certs = ", ".join(req.get("buyer_certifications", [])) or "standard industry certifications"

    prompt = f"""You are an elite international trade communication specialist.
Generate a 3-email outreach sequence from an Indian exporter to an international buyer.

## Context:
- Exporter Company: {req.get('exporter_name', 'Our Company')}
- Product Being Offered: {req.get('product_name')}
- Buyer Company: {req.get('buyer_company')}
- Buyer Country: {req.get('buyer_country')}
- Why This Buyer Now: {req.get('why_now')}
- Buyer's Required Certifications: {certs}
- Match Score: {req.get('match_score', 'N/A')}%

## Tone Guide for {req.get('buyer_country')}:
{tone}

## Email Requirements:
1. COLD EMAIL (Day 1): Reference the "Why Now" urgency. Mention relevant certifications. Clear single CTA. Max 150 words.
2. FOLLOW-UP (Day 5): Reference the unanswered first email. Add a new value point or market insight. Softer CTA.
3. FINAL REMINDER (Day 10): Short, direct, no pressure. Leave door open.

## Rules:
- NEVER use the phrase "I hope this email finds you well" or any generic AI fluff opening. Start immediately with the business purpose.
- Subject lines must be specific and compelling (no generic "Partnership Opportunity" lines)
- Each email must feel human-written, not template-like
- Reference real market context if possible
- CTA must be specific: "Can we schedule a 15-min call this week?" not "Let me know"

Return ONLY valid JSON:
{{
  "subject_cold": "<compelling, specific subject for cold email>",
  "subject_followup": "<subject for follow-up — reference previous>",
  "subject_final": "<subject for final nudge>",
  "cold_email": "<full cold email body, plain text with proper paragraphs>",
  "follow_up_email": "<full follow-up email body>",
  "final_reminder": "<short final reminder email body>",
  "cta": "<the single most important call-to-action>",
  "tone_note": "<one sentence explaining the cultural tone used>"
}}"""

    chat_completion = client.chat.completions.create(
        messages=[{"role": "user", "content": prompt}],
        model="llama-3.3-70b-versatile",
        temperature=0.4,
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

    return json.loads(raw)
