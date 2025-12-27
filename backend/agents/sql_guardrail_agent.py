from crewai import Agent
from utils.sql_normalizer import normalize_sql
from config import BQ_TABLE

FORBIDDEN = ["insert", "update", "delete", "merge", "drop", "alter", "truncate"]

def sql_guardrail_agent():
    return Agent(
        role="SQL Guardrail",
        goal="Ensure SQL is safe, valid, and executable",
        backstory="Senior data engineer enforcing strict query safety",
        allow_delegation=False,
        verbose=True
    )

def validate_sql(sql: str) -> str:
    sql = normalize_sql(sql)
    sql_lower = sql.lower()

    if not sql_lower.startswith("select"):
        raise ValueError("Only SELECT queries allowed")

    for word in FORBIDDEN:
        if word in sql_lower:
            raise ValueError(f"Forbidden keyword: {word}")

    if BQ_TABLE.lower() not in sql_lower:
        raise ValueError("Query must target approved table")

    return sql
