CREATE OR REPLACE TABLE mart.dim_product AS
SELECT product_id, sku, product_name, category, unit_price FROM raw.products;
CREATE OR REPLACE TABLE mart.dim_date AS
SELECT DISTINCT order_date AS date_key, year(order_date) AS year, quarter(order_date) AS quarter,
       month(order_date) AS month, dayname(order_date) AS day_name
FROM raw.orders;
CREATE OR REPLACE TABLE mart.fct_sales AS
SELECT oi.order_item_id, oi.order_id, oi.order_date, o.customer_id, oi.product_id,
       oi.quantity, oi.unit_price_at_order, oi.discount_amount,
       oi.quantity * oi.unit_price_at_order - oi.discount_amount AS net_amount
FROM raw.order_items oi
JOIN raw.orders o ON o.order_id = oi.order_id AND o.order_date = oi.order_date;
