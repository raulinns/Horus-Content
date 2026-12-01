SELECT * FROM (
  SELECT r.rolname AS role, c.relname AS objek,
    concat_ws(',',
      CASE WHEN has_table_privilege(r.oid, c.oid, 'SELECT') THEN 'R'
           WHEN has_any_column_privilege(r.oid, c.oid, 'SELECT') THEN 'R(kolom)' END,
      CASE WHEN has_table_privilege(r.oid, c.oid, 'INSERT') THEN 'W' END,
      CASE WHEN has_table_privilege(r.oid, c.oid, 'UPDATE') THEN 'U'
           WHEN has_any_column_privilege(r.oid, c.oid, 'UPDATE') THEN 'U(kolom)' END,
      CASE WHEN has_table_privilege(r.oid, c.oid, 'DELETE') THEN 'D' END) AS hak
  FROM pg_roles r CROSS JOIN pg_class c
  WHERE r.rolname IN ('staff_finance', 'staff_marketing', 'staff_rental',
                      'customer_service', 'staff_hr', 'manager_jerman')
    AND c.relnamespace = 'public'::regnamespace
    AND c.relkind IN ('r', 'v')
) m
WHERE hak <> ''
ORDER BY role, objek;
