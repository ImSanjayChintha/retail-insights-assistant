
# Retail Insights Assistant (GenAI + BigQuery + CrewAI)


## Overview

Any additional information goes here

The `Retail Insights Assistant` is a `GenAI-powered conversational analytics system` designed to query and summarize large-scale retail sales data (100GB+).
It allows business users to ask `natural language questions` (e.g., “What is the total sales per year?”) and receive `accurate, explainable insights` backed by `BigQuery analytics`.

The solution combines:
- `Gemini (LLM)` for natural language understanding and explanation
- `BigQuery` for scalable, deterministic analytics
- `CrewAI` for multi-agent orchestration
- `React + TypeScript` for a conversational UI


## Key Capabilities

Conversational Q&A over structured sales data

Executive-friendly summaries

- Open-ended analytical queries (no predefined logic)

- Schema-aware SQL generation (prevents hallucinations)

- Safe and auditable NL → SQL → Analytics pipeline

- Scales to 100GB+ datasets

### Application Workflow

```bash
User
 ↓
React Chat UI (Dialogflow-style)
 ↓
FastAPI Backend
 ↓
CrewAI Orchestrator
   ├─ SQL Planner Agent (Gemini)
   ├─ SQL Normalizer & Validator
   ├─ BigQuery Execution Agent
   └─ Insight Generator Agent (Gemini)
 ↓
BigQuery (Sales Analytics Table)
 ↓
Aggregated Results
 ↓
Natural Language Answer
 ↓
User
```


## Tech Stack

### Backend

- Python

- FastAPI

- CrewAI

- Gemini (Vertex AI)

- Google BigQuery

- Pandas (result handling only)

### Frontend

- React

- TypeScript

- Vite

- Simple CSS (inline styles)


## Setup & Execution Guide
### Prerequisites

- Python 3.9+

- Node.js 18+

- Google Cloud Project with:

- BigQuery enabled

- Vertex AI enabled

- Authenticated GCP environment








```bash
gcloud auth application-default login
```
    
### Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Update `config.py`

```bash
PROJECT_ID = "<GCP PROJECT_ID>"
BQ_TABLE = "<DATASET>"
LOCATION = "<REGION>"
GEMINI_MODEL = "<GEMINI_MODEL>"
```

Run backend:

```bash
uvicorn main:app --reload

```

Backend runs at:

```bash
http://localhost:8000
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev

```

Frontend runs at:

`http://localhost:5173`

### Example Queries

Users can ask:

- “What is the total sales per year?”

- “Which category generates the highest revenue?”

- “Top 5 states by revenue”

- “Show monthly sales trend”

- “How many orders were cancelled?”

Suggested queries are displayed in the UI and can be auto-sent.

### How It Works (Query Flow)

**1.** User enters a natural language question

**2. SQL Planner Agent (Gemini)** generates SQL using:

- Table schema

- Allowed derived dimensions (year, month, quarter)

**3. SQL Guardrail Agent**

- Normalizes SQL

- Blocks unsafe statements

**4. BigQuery Executor Agent**

- Executes SQL

- Returns aggregated results

**5. Insight Agent (Gemini)**

- Converts results into a business-friendly explanation


### Assumptions

- Sales data is available in BigQuery in a clean, deduplicated table

- `order_date` is a DATE column used for all time-based analysis

- Users ask analytical questions (not transactional updates)

- BigQuery cost limits are enforced via query configuration

- Gemini responses may include markdown and are normalized before validation

### Limitations

- No streaming (token-by-token) responses yet

- No authentication / user roles implemented

- Single-table analytics (no joins across datasets)

- No fine-grained SQL cost estimation shown in UI

- Schema hints are static (not dynamically refreshed in UI)

### Possible Improvements

### Data & Analytics

- Add multi-table joins (products, customers, inventory)

- Add YoY / MoM growth metrics as derived semantics

- Query cost estimation using BigQuery dry-run

### GenAI

- Conversation memory across turns

- Query intent caching

- Confidence scoring for answers

### Frontend

- Persist chat history

- Export chat or SQL results

- Dark mode

- Streaming responses

### Platform

- Authentication & Authorization

- Multi-tenant dataset support

- Monitoring & observability dashboards

### Why This Design Is Scalable

- BigQuery handles 100GB+ data efficiently

- Only aggregated results are sent to LLM

- Schema-aware prompting prevents hallucinations

- CrewAI enables extensible, modular agent workflows

- Idempotent data ingestion via scheduled jobs


### License

This project is for **assessment and demonstration purposes**.