\echo == default privileges on table
\dp rental
SELECT has_table_privilege('public','rental','SELECT') AS public_select;
SELECT proacl IS NULL AS func_acl_default FROM pg_proc WHERE proname='now';
\echo == roles
CREATE ROLE staff_rental;
GRANT SELECT, INSERT ON rental TO staff_rental;
GRANT UPDATE (return_date, last_update) ON rental TO staff_rental;
CREATE USER bu_kanzy PASSWORD '12345678';
GRANT staff_rental TO bu_kanzy;
\du
\dp rental
SET ROLE bu_kanzy;
SELECT current_user, session_user;
INSERT INTO rental(rental_date,inventory_id,customer_id,staff_id) VALUES (now(),3,3,1);
RESET ROLE;
GRANT USAGE ON SEQUENCE rental_rental_id_seq TO staff_rental;
SET ROLE bu_kanzy;
INSERT INTO rental(rental_date,inventory_id,customer_id,staff_id) VALUES (now(),3,3,1);
UPDATE rental SET return_date = now() WHERE rental_id = 1;
UPDATE rental SET customer_id = 2 WHERE rental_id = 1;
DELETE FROM rental WHERE rental_id = 3;
SELECT * FROM payment;
RESET ROLE;
\echo == update needs select on where columns
CREATE ROLE upd_only; GRANT UPDATE (return_date) ON rental TO upd_only;
SET ROLE upd_only;
UPDATE rental SET return_date = now() WHERE rental_id = 1;
UPDATE rental SET return_date = now();
RESET ROLE;
\echo == view semantics
CREATE VIEW view_hr_staff AS SELECT s.first_name, s.last_name, s.email, st.store_id, a.address, ci.city FROM staff s JOIN store st ON s.store_id=st.store_id JOIN address a ON a.address_id=st.address_id JOIN city ci ON ci.city_id=a.city_id;
CREATE ROLE staff_hr; GRANT SELECT ON view_hr_staff TO staff_hr;
SET ROLE staff_hr;
SELECT * FROM view_hr_staff;
SELECT * FROM staff;
RESET ROLE;
ALTER VIEW view_hr_staff SET (security_invoker = true);
SET ROLE staff_hr;
SELECT * FROM view_hr_staff;
RESET ROLE;
ALTER VIEW view_hr_staff SET (security_invoker = false);
\echo == current_user in view
CREATE VIEW view_marketing_pelanggan AS SELECT c.first_name, c.last_name, c.email, c.activebool FROM customer c JOIN staff s ON s.store_id = c.store_id WHERE lower(s.username) = current_user;
CREATE ROLE staff_marketing; GRANT SELECT ON view_marketing_pelanggan TO staff_marketing;
CREATE USER mike PASSWORD '12345678' IN ROLE staff_marketing;
CREATE USER jon PASSWORD '12345678' IN ROLE staff_marketing;
SET ROLE mike; SELECT current_user; SELECT * FROM view_marketing_pelanggan; RESET ROLE;
SET ROLE jon; SELECT * FROM view_marketing_pelanggan; RESET ROLE;
SET ROLE staff_marketing; SELECT count(*) FROM view_marketing_pelanggan; RESET ROLE;
\echo == column-level select
CREATE ROLE col_reader; GRANT SELECT (first_name, last_name, email, activebool) ON customer TO col_reader;
SET ROLE col_reader;
SELECT first_name, email FROM customer LIMIT 1;
SELECT * FROM customer;
RESET ROLE;
\echo == privilege check functions
SELECT has_table_privilege('bu_kanzy','rental','UPDATE') t_upd, has_column_privilege('bu_kanzy','rental','return_date','UPDATE') c_ret, has_column_privilege('bu_kanzy','rental','customer_id','UPDATE') c_cust, has_table_privilege('bu_kanzy','rental','DELETE') t_del;
SELECT grantee, table_name, privilege_type FROM information_schema.role_table_grants WHERE grantee IN ('staff_rental','staff_hr') ORDER BY 1,2,3;
SELECT grantee, table_name, column_name, privilege_type FROM information_schema.column_privileges WHERE grantee='staff_rental' AND privilege_type='UPDATE' ORDER BY column_name;
