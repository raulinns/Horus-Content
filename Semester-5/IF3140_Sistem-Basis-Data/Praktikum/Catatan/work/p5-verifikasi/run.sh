set -e
cd /work
bash scripts/seed_oltp.sh 2>&1 | tail -12
echo "=== C2"
psql "$POSTGRES_OLTP" -c '\d+ orders' | tail -22
psql "$POSTGRES_OLTP" -c "SELECT 'orders_2025_01' p, count(*) FROM orders_2025_01 UNION ALL SELECT 'orders_2025_12', count(*) FROM orders_2025_12;"
psql "$POSTGRES_OLTP" -c "SELECT tableoid::regclass, count(*) FROM orders GROUP BY 1 ORDER BY 1;"
echo "=== try PK on order_id only"
psql "$POSTGRES_OLTP" -c "CREATE TABLE t_bad (id int, d date, PRIMARY KEY (id)) PARTITION BY RANGE (d);" || true
echo "=== D1"
sling conns list; sling conns test POSTGRES_OLTP
echo "=== D3"
sling run -r el/praprak_full.yaml 2>&1 | tail -15
duckdb "$DWH_DUCKDB_FILE" -c "SELECT 'customers', count(*) FROM raw.customers UNION ALL SELECT 'orders', count(*) FROM raw.orders;"
duckdb "$DWH_DUCKDB_FILE" -c "DESCRIBE raw.orders;"
echo "=== E1"
bash scripts/run_praprak_update.sh
echo "=== E3 run1"
sling run -r el/praprak_inc.yaml 2>&1 | tail -15
echo "=== E3 run2"
sling run -r el/praprak_inc.yaml 2>&1 | tail -15
echo "=== E4"
duckdb "$DWH_DUCKDB_FILE" -c "SELECT count(*) n, count(DISTINCT customer_id) d FROM raw.customers; SELECT customer_id, tier, updated_at FROM raw.customers WHERE customer_id=1;"
duckdb "$DWH_DUCKDB_FILE" -c "SELECT count(*) n, count(DISTINCT (order_id, order_date)) d FROM raw.orders; SELECT order_id, order_date, status, updated_at FROM raw.orders WHERE order_id IN (1,50001) ORDER BY 1;"
echo "=== F"
duckdb "$DWH_DUCKDB_FILE" -c ".read transform/praprak_transform.sql"
duckdb "$DWH_DUCKDB_FILE" -c "SELECT count(*) FROM mart.fct_orders_mini; SELECT province, count(*) AS total_orders FROM mart.fct_orders_mini GROUP BY province ORDER BY total_orders DESC, province LIMIT 5;"
duckdb "$DWH_DUCKDB_FILE" -c "SELECT province, count(*) AS total_orders FROM mart.fct_orders_mini GROUP BY province ORDER BY total_orders DESC, province;"
