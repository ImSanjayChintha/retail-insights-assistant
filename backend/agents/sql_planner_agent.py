from crewai import Agent
from vertexai.preview.generative_models import GenerativeModel
from utils.schema_cache import load_schema
from utils.derived_dimensions import DERIVED_DIMENSIONS
from config import GEMINI_MODEL, BQ_TABLE

model = GenerativeModel(GEMINI_MODEL)

def sql_planner_agent():
    return Agent(
        role="SQL Planner",
        goal="Convert business questions into valid BigQuery SQL",
        backstory="Senior data analyst with strong SQL and analytics knowledge",
        allow_delegation=False,
        verbose=True,
        llm=lambda prompt: model.generate_content(prompt).text
    )

def generate_sql(question: str) -> str:
    schema = load_schema()

    prompt = f"""
        You are a senior data analyst.

        BigQuery table:
        {BQ_TABLE}

        Available physical columns:
        {schema}

        Allowed derived dimensions:
        {DERIVED_DIMENSIONS}

        Rules:
        - SELECT queries only
        - No DML or DDL
        - Use only listed columns
        - Use derived dimensions where needed
        - Always include LIMIT
        - Return ONLY SQL
        - Ensure SQL is syntactically correct for BigQuery
        

        User question:
        {question}
        """
    return model.generate_content(prompt).text
