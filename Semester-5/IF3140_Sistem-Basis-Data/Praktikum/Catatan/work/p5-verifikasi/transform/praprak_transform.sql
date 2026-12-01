CREATE SCHEMA IF NOT EXISTS mart;

CREATE OR REPLACE TABLE mart.dim_customer AS
SELECT customer_id, full_name, city, province, tier, updated_at
FROM raw.customers;

CREATE OR REPLACE TABLE mart.fct_orders_mini AS
SELECT
    o.order_id,
    o.order_date,
    o.customer_id,
    c.province,
    c.tier,
    o.status,
    o.shipping_fee,
    o.updated_at
FROM raw.orders o
INNER JOIN mart.dim_customer c ON o.customer_id = c.customer_id;
