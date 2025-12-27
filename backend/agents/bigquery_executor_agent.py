from crewai import Agent
from google.cloud import bigquery
from config import PROJECT_ID, LOCATION

client = bigquery.Client(project=PROJECT_ID, location=LOCATION)

def bigquery_executor_agent():
    return Agent(
        role="BigQuery Executor",
        goal="Execute validated SQL and return structured results",
        backstory="Reliable analytics execution engine",
        allow_delegation=False,
        verbose=True
    )

def execute_query(sql: str):
    job = client.query(sql)
    return job.result().to_dataframe()
