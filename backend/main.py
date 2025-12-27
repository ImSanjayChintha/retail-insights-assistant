from fastapi import FastAPI
from pydantic import BaseModel
from crew.crew_runner import run_crew
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(title="Retail Insights Assistant (CrewAI)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    question: str

@app.post("/ask")
def ask(req: QueryRequest):
    return run_crew(req.question)
