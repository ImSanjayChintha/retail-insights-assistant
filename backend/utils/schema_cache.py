from functools import lru_cache
from config import BQ_TABLE
from utils.schema_loader import get_table_schema

@lru_cache(maxsize=1)
def load_schema() -> str:
    return get_table_schema(BQ_TABLE)
