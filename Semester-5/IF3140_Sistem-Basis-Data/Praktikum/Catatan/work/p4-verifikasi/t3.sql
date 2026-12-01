\set VERBOSITY terse
\echo == default EXECUTE to PUBLIC
CREATE FUNCTION jumlah_rental(p_customer int) RETURNS bigint LANGUAGE sql STABLE AS $$ SELECT count(*) FROM rental WHERE customer_id = p_customer $$;
\df+ jumlah_rental
SELECT has_function_privilege('mike','jumlah_rental(int)','EXECUTE') mike_exec;
SET ROLE mike; SELECT jumlah_rental(1); RESET ROLE;
\echo == SECURITY DEFINER
CREATE OR REPLACE FUNCTION jumlah_rental(p_customer int) RETURNS bigint LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp AS $$ SELECT count(*) FROM rental WHERE customer_id = p_customer $$;
SET ROLE mike; SELECT jumlah_rental(1); RESET ROLE;
REVOKE EXECUTE ON FUNCTION jumlah_rental(int) FROM PUBLIC;
SET ROLE mike; SELECT jumlah_rental(1); RESET ROLE;
GRANT EXECUTE ON FUNCTION jumlah_rental(int) TO staff_marketing;
SET ROLE mike; SELECT jumlah_rental(1); RESET ROLE;
\echo == function current_user inside definer
CREATE FUNCTION siapa() RETURNS text LANGUAGE sql SECURITY DEFINER AS $$ SELECT current_user || '/' || session_user $$;
SET ROLE mike; SELECT siapa(); RESET ROLE;
\echo == procedure
CREATE PROCEDURE kembalikan_film(p_rental int) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$
BEGIN
  UPDATE rental SET return_date = now(), last_update = now() WHERE rental_id = p_rental AND return_date IS NULL;
  IF NOT FOUND THEN RAISE EXCEPTION 'Rental % tidak ada atau sudah dikembalikan', p_rental; END IF;
END $$;
REVOKE EXECUTE ON PROCEDURE kembalikan_film(int) FROM PUBLIC;
GRANT EXECUTE ON PROCEDURE kembalikan_film(int) TO customer_service;
UPDATE rental SET return_date = NULL WHERE rental_id = 2;
SET ROLE ms_daniel; CALL kembalikan_film(2); CALL kembalikan_film(2); UPDATE rental SET return_date = NULL WHERE rental_id=2; RESET ROLE;
SET ROLE mike; CALL kembalikan_film(1); RESET ROLE;
SET ROLE ms_daniel; SELECT kembalikan_film(2); RESET ROLE;
\echo == audit trigger
CREATE TABLE audit_log (id serial PRIMARY KEY, waktu timestamptz DEFAULT now(), pengguna text, tabel text, operasi text, data_lama jsonb, data_baru jsonb);
CREATE FUNCTION catat_audit() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$
BEGIN
  INSERT INTO audit_log(pengguna, tabel, operasi, data_lama, data_baru)
  VALUES (session_user, TG_TABLE_NAME, TG_OP,
          CASE WHEN TG_OP <> 'INSERT' THEN to_jsonb(OLD) END,
          CASE WHEN TG_OP <> 'DELETE' THEN to_jsonb(NEW) END);
  RETURN COALESCE(NEW, OLD);
END $$;
CREATE TRIGGER trg_audit_rental AFTER INSERT OR UPDATE OR DELETE ON rental FOR EACH ROW EXECUTE FUNCTION catat_audit();
SET ROLE bu_kanzy; UPDATE rental SET return_date = now() WHERE rental_id = 1; SELECT * FROM audit_log; RESET ROLE;
SELECT pengguna, tabel, operasi, data_baru->>'return_date' IS NOT NULL AS ada FROM audit_log;
\echo == non definer audit function fails
ALTER FUNCTION catat_audit() SECURITY INVOKER;
SET ROLE bu_kanzy; UPDATE rental SET return_date = now() WHERE rental_id = 1; RESET ROLE;
ALTER FUNCTION catat_audit() SECURITY DEFINER;
\echo == trigger business rule: manager only German films
CREATE ROLE manager; GRANT SELECT ON film, language TO manager; GRANT INSERT ON film TO manager; GRANT USAGE ON SEQUENCE film_film_id_seq TO manager;
CREATE USER pak_kingel PASSWORD '12345678' IN ROLE manager;
CREATE FUNCTION cek_film_jerman() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF pg_has_role(current_user, 'manager', 'MEMBER')
     AND NOT pg_has_role(current_user, 'pg_database_owner', 'MEMBER')
     AND NEW.language_id <> (SELECT language_id FROM language WHERE name = 'German') THEN
    RAISE EXCEPTION 'Manager hanya boleh menyimpan film berbahasa Jerman';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER trg_film_jerman BEFORE INSERT OR UPDATE ON film FOR EACH ROW EXECUTE FUNCTION cek_film_jerman();
SET ROLE pak_kingel;
INSERT INTO film(title, release_year, language_id) VALUES ('Das Boot', 1981, 6);
INSERT INTO film(title, release_year, language_id) VALUES ('Titanic', 1997, 1);
RESET ROLE;
INSERT INTO film(title, release_year, language_id) VALUES ('Admin Film', 2000, 1);
SELECT pg_has_role('postgres','manager','MEMBER') postgres_member_manager;
\echo == updatable view WITH CHECK OPTION
CREATE VIEW film_jerman AS SELECT film_id, title, release_year, language_id, original_language_id FROM film WHERE language_id = 6 WITH CHECK OPTION;
CREATE ROLE manager2; GRANT SELECT, INSERT ON film_jerman TO manager2;
SET ROLE manager2;
INSERT INTO film_jerman(title, release_year, language_id) VALUES ('Lola rennt', 1998, 6);
INSERT INTO film_jerman(title, release_year, language_id) VALUES ('Amelie', 2001, 5);
RESET ROLE;
\echo == RLS
CREATE ROLE rls_mkt; GRANT SELECT (first_name, last_name, email, activebool, store_id) ON customer TO rls_mkt;
GRANT SELECT ON staff TO rls_mkt;
CREATE USER mike2 PASSWORD 'x' IN ROLE rls_mkt;
INSERT INTO staff(first_name,last_name,store_id,username) VALUES ('Mike','Two',1,'mike2');
ALTER TABLE customer ENABLE ROW LEVEL SECURITY;
CREATE POLICY pelanggan_toko_sendiri ON customer FOR SELECT TO rls_mkt USING (store_id = (SELECT store_id FROM staff WHERE username = current_user));
SET ROLE mike2; SELECT first_name, last_name, email, activebool FROM customer; RESET ROLE;
SET ROLE mike; SELECT * FROM view_marketing_pelanggan; RESET ROLE;
SELECT count(*) AS owner_sees FROM customer;
ALTER TABLE customer DISABLE ROW LEVEL SECURITY;
\echo == grant on schema? function in transaction control proc
