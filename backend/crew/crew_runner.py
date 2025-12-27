from crewai import Crew, Task
from agents.sql_planner_agent import sql_planner_agent, generate_sql
from agents.sql_guardrail_agent import sql_guardrail_agent, validate_sql
from agents.bigquery_executor_agent import bigquery_executor_agent, execute_query
from agents.insight_agent import insight_agent, generate_insight

def run_crew(question: str):
    # Agents
    planner = sql_planner_agent()
    guardrail = sql_guardrail_agent()
    executor = bigquery_executor_agent()
    insight = insight_agent()

    # Step 1: SQL Generation
    raw_sql = generate_sql(question)

    # Step 2: Normalize & Validate
    validated_sql = validate_sql(raw_sql)

    # Step 3: Execute BigQuery
    df = execute_query(validated_sql)

    # Step 4: Generate Insight
    answer = generate_insight(df)

    return {
        "sql": validated_sql,
        "rows": len(df),
        "answer": answer
    }
