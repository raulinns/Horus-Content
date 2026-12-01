import subprocess, os
# (user, sql, expected_allowed) derived from business rules, not from GRANT script
CASES = [
 ("mas_der","SELECT count(*) FROM payment",True),
 ("mas_der","INSERT INTO payment(customer_id,staff_id,rental_id,amount,payment_date) VALUES (1,1,1,1.00,now())",True),
 ("mas_der","UPDATE payment SET amount=0",False),
 ("mas_der","DELETE FROM payment",False),
 ("mas_der","SELECT count(*) FROM rental",True),
 ("mas_der","SELECT count(*) FROM inventory",True),
 ("mas_der","SELECT * FROM view_finance_pelanggan",True),
 ("mas_der","SELECT * FROM view_finance_store",True),
 ("mas_der","SELECT * FROM customer",False),
 ("mas_der","SELECT * FROM staff",False),
 ("mike","SELECT * FROM view_marketing_pelanggan",True),
 ("mike","SELECT address_id FROM customer",False),
 ("mike","SELECT * FROM view_hr_staff",False),
 ("bu_kanzy","INSERT INTO rental(rental_date,inventory_id,customer_id,staff_id) VALUES (now(),3,3,1)",True),
 ("bu_kanzy","UPDATE rental SET return_date=now(), last_update=now() WHERE rental_id=1",True),
 ("bu_kanzy","UPDATE rental SET customer_id=2 WHERE rental_id=1",False),
 ("bu_kanzy","UPDATE rental SET rental_date=now() WHERE rental_id=1",False),
 ("bu_kanzy","DELETE FROM rental WHERE rental_id=1",False),
 ("ms_daniel","INSERT INTO rental(rental_date,inventory_id,customer_id,staff_id) VALUES (now(),3,3,1)",True),
 ("ms_daniel","UPDATE rental SET return_date=now() WHERE rental_id=1",True),
 ("ms_daniel","UPDATE customer SET email='x@y.z' WHERE customer_id=1",True),
 ("ms_daniel","UPDATE customer SET first_name='X' WHERE customer_id=1",False),
 ("ms_daniel","SELECT title FROM film",True),
 ("ms_daniel","SELECT address_id FROM customer",False),
 ("ms_daniel","DELETE FROM rental WHERE rental_id=1",False),
 ("ms_lia","SELECT * FROM view_hr_staff",True),
 ("ms_lia","SELECT * FROM staff",False),
 ("ms_lia","SELECT * FROM customer",False),
 ("ms_lia","SELECT * FROM payment",False),
 ("pak_kingel","SELECT title FROM film",True),
 ("pak_kingel","SELECT * FROM language",True),
 ("pak_kingel","INSERT INTO view_film_jerman(title,release_year,language_id) VALUES ('Das Boot',1981,6)",True),
 ("pak_kingel","INSERT INTO view_film_jerman(title,release_year,language_id) VALUES ('Heat',1995,1)",False),
 ("pak_kingel","INSERT INTO film(title,release_year,language_id) VALUES ('Heat',1995,1)",False),
 ("pak_kingel","DELETE FROM view_bahasa_jerman",True),
 ("pak_kingel","DELETE FROM language WHERE name='English'",False),
 ("pak_kingel","INSERT INTO view_bahasa_jerman(name) VALUES ('German')",True),
 ("pak_kingel","INSERT INTO view_bahasa_jerman(name) VALUES ('Dutch')",False),
 ("pak_kingel","UPDATE film SET title='X'",False),
]
env = dict(os.environ, PGPASSWORD="12345678")
bad = 0
for user, sql, exp in CASES:
    r = subprocess.run(["psql","-h","127.0.0.1","-p","54329","-d","dvdrental","-U",user,"-v","ON_ERROR_STOP=1","-qAt",
                        "-c","BEGIN","-c",sql,"-c","ROLLBACK"], env=env, capture_output=True, text=True)
    ok = r.returncode == 0
    err = r.stderr.strip().splitlines()[0] if r.stderr.strip() else ""
    flag = "OK " if ok == exp else "MISMATCH"
    bad += ok != exp
    print(f"{flag} {user:10} {'ALLOW' if ok else 'DENY ':5} | {sql[:70]} | {err[:70]}")
print("mismatches:", bad)
