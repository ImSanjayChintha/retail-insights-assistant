DERIVED_DIMENSIONS = """
You may derive the following dimensions using BigQuery SQL:

Time-based dimensions:
- year        → EXTRACT(YEAR FROM order_date)
- month       → EXTRACT(MONTH FROM order_date)
- month_name  → FORMAT_DATE('%B', order_date)
- quarter     → EXTRACT(QUARTER FROM order_date)
- year_month  → FORMAT_DATE('%Y-%m', order_date)

Business metrics:
- total_sales → SUM(amount)
- total_orders → COUNT(DISTINCT order_id)
- avg_order_value → SUM(amount) / COUNT(DISTINCT order_id)

Notes:
- order_date is of type DATE
- amount is FLOAT
- order_id is STRING
"""
