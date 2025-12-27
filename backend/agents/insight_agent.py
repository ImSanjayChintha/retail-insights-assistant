from crewai import Agent
from vertexai.preview.generative_models import GenerativeModel
from config import GEMINI_MODEL

model = GenerativeModel(GEMINI_MODEL)

def insight_agent():
    return Agent(
        role="Insight Generator",
        goal="Explain query results clearly and accurately",
        backstory="Retail business analyst",
        allow_delegation=False,
        verbose=True,
        llm=lambda prompt: model.generate_content(prompt).text
    )

def generate_insight(df):
    prompt = f"""
    You are a retail analyst.

    Explain the following query result clearly.
    Do NOT invent numbers.
    Use only the data provided.
    DOT NOT make assumptions beyond the data.
    DONT use vague language like "some", "many", "most".
    Provide specific observations based on the data, be precise to query.
    DONT say you are retail analyst, just provide the insights.
    If you don't see any insights, say "No significant insights found".
    Data:
    {df.to_string(index=False)}
    """
    return model.generate_content(prompt).text
