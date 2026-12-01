-- 0. Hapus akses PUBLIC yang tidak diperlukan
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;

-- View
CREATE VIEW view_finance_pelanggan AS
SELECT DISTINCT c.customer_id, c.first_name, c.last_name, c.email
FROM customer c JOIN payment p ON p.customer_id = c.customer_id;

CREATE VIEW view_finance_store AS
SELECT s.store_id, a.address, ci.city, co.country
FROM store s JOIN address a ON a.address_id = s.address_id
JOIN city ci ON ci.city_id = a.city_id
JOIN country co ON co.country_id = ci.country_id;

CREATE VIEW view_marketing_pelanggan AS
SELECT c.first_name, c.last_name, c.email, c.activebool
FROM customer c JOIN staff s ON s.store_id = c.store_id
WHERE lower(s.username) = current_user;

CREATE VIEW view_hr_staff AS
SELECT s.first_name, s.last_name, s.email, s.store_id, a.address, ci.city
FROM staff s JOIN store st ON st.store_id = s.store_id
JOIN address a ON a.address_id = st.address_id
JOIN city ci ON ci.city_id = a.city_id;

CREATE VIEW view_film_jerman AS
SELECT film_id, title, release_year, language_id
FROM film
WHERE language_id = (SELECT language_id FROM language WHERE name = 'German')
WITH CHECK OPTION;

CREATE VIEW view_bahasa_jerman AS
SELECT language_id, name FROM language WHERE name = 'German'
WITH CHECK OPTION;

-- a. Finance
CREATE ROLE staff_finance;
GRANT SELECT, INSERT ON payment TO staff_finance;
GRANT USAGE ON SEQUENCE payment_payment_id_seq TO staff_finance;
GRANT SELECT ON rental, inventory, film TO staff_finance;
GRANT SELECT ON view_finance_pelanggan, view_finance_store TO staff_finance;
CREATE USER mas_der PASSWORD '12345678' IN ROLE staff_finance;

-- b. Marketing
CREATE ROLE staff_marketing;
GRANT SELECT ON view_marketing_pelanggan TO staff_marketing;
CREATE USER mike PASSWORD '12345678' IN ROLE staff_marketing;
CREATE USER jon PASSWORD '12345678' IN ROLE staff_marketing;

-- c. Rental staff
CREATE ROLE staff_rental;
GRANT SELECT, INSERT ON rental TO staff_rental;
GRANT UPDATE (return_date, last_update) ON rental TO staff_rental;
GRANT USAGE ON SEQUENCE rental_rental_id_seq TO staff_rental;
CREATE USER bu_kanzy PASSWORD '12345678' IN ROLE staff_rental;

-- d. Customer service (masa percobaan 6 bulan)
CREATE ROLE customer_service;
GRANT SELECT, INSERT, UPDATE ON rental TO customer_service;
GRANT USAGE ON SEQUENCE rental_rental_id_seq TO customer_service;
GRANT SELECT (customer_id, first_name, last_name, email), UPDATE (email) ON customer TO customer_service;
GRANT SELECT ON film TO customer_service;
CREATE USER ms_daniel PASSWORD '12345678' VALID UNTIL '2027-05-20' IN ROLE customer_service;

-- e. HR
CREATE ROLE staff_hr;
GRANT SELECT ON view_hr_staff TO staff_hr;
CREATE USER ms_lia PASSWORD '12345678' IN ROLE staff_hr;

-- f. Manajer film berbahasa Jerman
CREATE ROLE manager_jerman;
GRANT SELECT ON film, language TO manager_jerman;
GRANT SELECT, INSERT ON view_film_jerman TO manager_jerman;
GRANT USAGE ON SEQUENCE film_film_id_seq TO manager_jerman;
GRANT SELECT, INSERT, DELETE ON view_bahasa_jerman TO manager_jerman;
GRANT USAGE ON SEQUENCE language_language_id_seq TO manager_jerman;
CREATE USER pak_kingel PASSWORD '12345678' IN ROLE manager_jerman;
