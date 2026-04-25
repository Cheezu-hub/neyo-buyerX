from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.models import ExporterProfile, MatchResponse, OutreachRequest, ReadinessRequest
from app.services.matcher import match_buyers
from app.services.outreach import generate_outreach
import uvicorn
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="Neyo Global BuyerX AI Engine",
    description="AI-powered export lead conversion platform for Indian exporters",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.get("/health")
def health():
    return {"status": "ok", "version": "2.0.1", "service": "Neyo BuyerX AI Engine"}


@app.post("/match")
async def match(exporter: ExporterProfile):
    try:
        matches, readiness_score, readiness_gaps = await match_buyers(exporter.dict())
        return {
            "matches": matches,
            "total_buyers_evaluated": 20,
            "readiness_score": readiness_score,
            "readiness_gaps": readiness_gaps
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/outreach")
async def outreach(req: OutreachRequest):
    try:
        data = await generate_outreach(req.dict())
        return data
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
