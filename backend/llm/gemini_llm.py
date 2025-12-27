from crewai import LLM
import config, os

os.environ["OPENAI_API_KEY"] = ""

def get_gemini_llm():
    return LLM(
        model=config.GEMINI_MODEL,
        provider="google",
        temperature=0,
        max_tokens=2048,
        project=config.PROJECT_ID,
        location=config.LOCATION
    )
