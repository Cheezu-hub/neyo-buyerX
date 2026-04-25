# Neyo Global BuyerX v2.0.1 — AI Export Lead Conversion Engine

## 🌟 What's New in v2.0.1
- **Hardened Security**: Restricted CORS origins to local development and production-ready environments.
- **Improved Matching Engine**: Added certification blocker logic—AI now detects missing mandatory certifications and flags them as deal-breakers.
- **Refined Outreach**: AI email generator now avoids generic openings and "AI fluff," delivering more professional and direct business communication.
- **Updated Dependencies**: Latest security and performance patches for frontend libraries.


A production-grade MVP that helps Indian exporters find, prioritize, and convert international buyers using AI.

---

## 🚀 Quick Start

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env from example
cp .env.example .env
# Paste your GROQ_API_KEY into .env

# Run
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend

```bash
cd frontend
npm install

# Create .env.local
echo "VITE_API_URL=http://localhost:8000" > .env.local

npm run dev
# → http://localhost:5173
```

---

## 🏗 Architecture

```
neyo-buyerx/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app, CORS, routes
│   │   ├── models.py            # Pydantic request/response models
│   │   └── services/
│   │       ├── matcher.py       # AI buyer ranking + dual scoring
│   │       └── outreach.py      # AI email sequence generator
│   ├── data/
│   │   └── buyers.json          # 20 enriched buyer profiles
│   └── requirements.txt
│
└── frontend/
    └── src/
        ├── App.jsx              # Router + Nav + Toast
        ├── App.css              # Full design system
        ├── pages/
        │   ├── Dashboard.jsx    # Matching engine UI
        │   ├── Tracker.jsx      # Deal pipeline Kanban
        │   └── Readiness.jsx    # Export readiness center
        ├── components/
        │   ├── ExporterForm.jsx  # Exporter profile input
        │   ├── BuyerCard.jsx     # Full buyer intelligence card
        │   ├── OutreachModal.jsx # AI email sequence modal
        │   └── ProgressRing.jsx  # Animated SVG score ring
        └── hooks/
            └── useTracker.js    # localStorage deal tracker
```

---

## 🌐 API Reference

### POST /match
Rank buyers against exporter profile.

**Request:**
```json
{
  "company_name": "Sharma Agro Exports",
  "product_name": "Basmati Rice",
  "category": "Agriculture / Food",
  "export_volume": "medium",
  "certifications": ["organic", "ISO 22000"],
  "target_regions": ["Europe", "Middle East"],
  "company_size": "medium"
}
```

**Response:**
```json
{
  "matches": [
    {
      "buyer_id": 6,
      "company_name": "Organic Harvest BV",
      "country": "Netherlands",
      "match_score": 91,
      "conversion_score": 84,
      "trust_score": 91,
      "why_now": "Urgently sourcing Indian organic suppliers after signing new EU distribution deal.",
      "risk_alerts": [{"type": "FRICTION", "message": "..."}],
      "match_reasons": ["..."],
      "recommended_action": "...",
      "follow_up_plan": {"day_1": "...", "day_5": "...", "day_10": "..."}
    }
  ],
  "total_buyers_evaluated": 20,
  "readiness_score": 74,
  "readiness_gaps": ["Get EU Organic certification", "Improve MOQ clarity"]
}
```

### POST /outreach
Generate a 3-email sequence for a buyer.

**Request:**
```json
{
  "exporter_name": "Sharma Agro Exports",
  "product_name": "Organic Basmati Rice",
  "buyer_company": "Organic Harvest BV",
  "buyer_country": "Netherlands",
  "why_now": "Urgently sourcing Indian organic suppliers.",
  "buyer_certifications": ["EU Organic", "ISO 22000"],
  "match_score": 91
}
```

**Response:**
```json
{
  "subject_cold": "...",
  "subject_followup": "...",
  "subject_final": "...",
  "cold_email": "...",
  "follow_up_email": "...",
  "final_reminder": "...",
  "cta": "...",
  "tone_note": "..."
}
```

---

## ☁️ Deployment

### Frontend → Vercel

```bash
# In frontend directory
npm run build

# Push to GitHub, then:
# vercel.com → Import repo → Set:
# VITE_API_URL = https://your-backend.onrender.com
```

### Backend → Render

1. Push repo to GitHub
2. Render → New Web Service → Connect repo
3. Root: `backend`
4. Build: `pip install -r requirements.txt`
5. Start: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
6. Add env var: `GROQ_API_KEY = your_key_here`

### Backend → Railway (Alternative)

```bash
cd backend
railway init
railway up
railway variables set GROQ_API_KEY=your_key_here
```

---

## 🎯 60-Second Founder Demo Flow

1. **Problem (5s):** "Indian exporters have leads but don't know who to contact first or how."
2. **Form fill (10s):** Enter product, category, certifications, regions.
3. **Match results (10s):** Show ranked buyers with dual scores — "This isn't just a list. It's prioritized by AI."
4. **Dual scores (10s):** "Match = fit. Conversion = likelihood to close NOW."
5. **Risk alerts (5s):** "Every buyer comes with specific blockers and friction points."
6. **Outreach live (10s):** Click Generate Outreach — show culturally-adapted email appear.
7. **Track lead (5s):** Add to tracker, show Kanban board.
8. **Close (5s):** "This turns Neyo's buyer data into a full conversion engine."

---

## ⚠️ Known Weak Areas (Honest Assessment)

1. **No real buyer data** — buyers.json is synthetic. Real value requires live data from Neyo's actual database or third-party providers.
2. **AI scores vary** — Groq/LLaMA scores can differ between runs. Add score caching or a post-process normalization layer for consistency.
3. **No auth** — anyone with the URL can use the tool. Add Clerk or Supabase Auth for real deployment.
4. **Tracker is localStorage only** — multi-device sync requires a backend (Supabase or PlanetScale work well here).
5. **Outreach tone** — AI emails are good but need human review before sending. Add a "Review before sending" warning in the modal.
6. **Mobile UX** — the two-column layout degrades on phones. The form + results stacking works but needs more polish.
7. **Rate limits** — Groq free tier has limits. Production needs a paid key and backend caching for repeated searches.

---

## 🔑 Environment Variables

| Variable | Where | Value |
|---|---|---|
| `GROQ_API_KEY` | Backend `.env` | Your Groq API key |
| `VITE_API_URL` | Frontend `.env.local` | `http://localhost:8000` (dev) or production URL |
