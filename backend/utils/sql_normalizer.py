import re

def normalize_sql(sql: str) -> str:

    sql = sql.strip()


    sql = re.sub(r"^```sql", "", sql, flags=re.IGNORECASE)
    sql = re.sub(r"^```", "", sql)
    sql = re.sub(r"```$", "", sql)

    return sql.strip()
