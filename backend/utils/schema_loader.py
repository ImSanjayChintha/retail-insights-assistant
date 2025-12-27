from google.cloud import bigquery
from config import PROJECT_ID

client = bigquery.Client(project=PROJECT_ID)

def get_table_schema(table_id: str) -> str:

    table = client.get_table(table_id)

    schema_lines = []
    for field in table.schema:
        schema_lines.append(f"- {field.name} ({field.field_type})")

    return "\n".join(schema_lines)
