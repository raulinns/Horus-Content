\set VERBOSITY terse
CREATE OR REPLACE FUNCTION cek_film_jerman() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF pg_has_role(current_user, 'manager', 'MEMBER')
     AND NOT (SELECT rolsuper FROM pg_roles WHERE rolname = current_user)
     AND NEW.language_id <> (SELECT language_id FROM language WHERE name = 'German') THEN
    RAISE EXCEPTION 'Manager hanya boleh menyimpan film berbahasa Jerman';
  END IF;
  RETURN NEW;
END $$;
SET ROLE pak_kingel;
INSERT INTO film(title, release_year, language_id) VALUES ('M', 1931, 6);
INSERT INTO film(title, release_year, language_id) VALUES ('Heat', 1995, 1);
RESET ROLE;
INSERT INTO film(title, release_year, language_id) VALUES ('Admin Film 2', 2000, 1);
GRANT USAGE ON SEQUENCE film_film_id_seq TO manager2;
SET ROLE manager2;
INSERT INTO film_jerman(title, release_year, language_id) VALUES ('Lola rennt', 1998, 6);
INSERT INTO film_jerman(title, release_year, language_id) VALUES ('Amelie', 2001, 5);
SELECT title FROM film_jerman;
SELECT title FROM film;
RESET ROLE;
TRUNCATE audit_log;
