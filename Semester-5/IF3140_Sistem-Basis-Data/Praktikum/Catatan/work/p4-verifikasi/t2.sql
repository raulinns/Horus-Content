\echo == VALID UNTIL on group role vs login role
CREATE ROLE customer_service VALID UNTIL '2000-01-01';
CREATE USER ms_daniel PASSWORD '12345678' IN ROLE customer_service;
CREATE USER ms_trial PASSWORD '12345678' VALID UNTIL '2000-01-01';
SELECT rolname, rolcanlogin, rolvaliduntil FROM pg_roles WHERE rolname IN ('customer_service','ms_daniel','ms_trial');
\echo == SET ROLE non member
SET ROLE mike;
SET ROLE bu_kanzy;
RESET ROLE;
\echo == grant option and revoke
CREATE USER amit PASSWORD 'x'; CREATE USER satoshi PASSWORD 'x';
GRANT SELECT ON film TO amit WITH GRANT OPTION;
SET ROLE amit; GRANT SELECT ON film TO satoshi; RESET ROLE;
\dp film
REVOKE SELECT ON film FROM amit;
REVOKE SELECT ON film FROM amit RESTRICT;
REVOKE GRANT OPTION FOR SELECT ON film FROM amit CASCADE;
\dp film
GRANT SELECT ON film TO amit WITH GRANT OPTION;
SET ROLE amit; GRANT SELECT ON film TO satoshi; RESET ROLE;
REVOKE SELECT ON film FROM amit CASCADE;
\dp film
\echo == two grantors
GRANT SELECT ON film TO amit WITH GRANT OPTION;
GRANT SELECT ON film TO satoshi;
SET ROLE amit; GRANT SELECT ON film TO satoshi; RESET ROLE;
\dp film
REVOKE SELECT ON film FROM amit CASCADE;
SELECT has_table_privilege('satoshi','film','SELECT') AS satoshi_still;
\echo == revoke granted by non-grantor
GRANT SELECT ON film TO amit WITH GRANT OPTION;
SET ROLE amit; GRANT SELECT ON film TO mike; RESET ROLE;
REVOKE SELECT ON film FROM mike;
SELECT has_table_privilege('mike','film','SELECT') AS mike_after_postgres_revoke;
REVOKE SELECT ON film FROM mike GRANTED BY amit;
SELECT has_table_privilege('mike','film','SELECT') AS mike_after_granted_by;
REVOKE ALL ON film FROM amit, satoshi CASCADE;
\echo == public
GRANT SELECT ON language TO PUBLIC;
SELECT has_table_privilege('mike','language','SELECT') mike_lang;
REVOKE SELECT ON language FROM PUBLIC;
SELECT has_table_privilege('mike','language','SELECT') mike_lang2;
