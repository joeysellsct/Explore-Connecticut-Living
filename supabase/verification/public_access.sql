-- Inspect catalog metadata only. A grant and a matching RLS policy are distinct.
-- No application rows, emails, IDs, tokens or function bodies are selected.
select c.relname as relation,
       r.rolname as api_role,
       c.relrowsecurity as rls_enabled,
       has_table_privilege(r.oid, c.oid, 'SELECT') as can_select,
       has_table_privilege(r.oid, c.oid, 'INSERT') as can_insert,
       has_table_privilege(r.oid, c.oid, 'UPDATE') as can_update,
       has_table_privilege(r.oid, c.oid, 'DELETE') as can_delete,
       has_table_privilege(r.oid, c.oid, 'TRUNCATE') as can_truncate,
       (select count(*) from pg_policies p
         where p.schemaname = 'public' and p.tablename = c.relname
           and ('public' = any(p.roles) or r.rolname = any(p.roles))) as direct_policy_count
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
cross join pg_roles r
where n.nspname = 'public' and c.relkind in ('r','p')
  and r.rolname in ('anon','authenticated')
order by c.relname, r.rolname;

-- Review policy operations and scopes without exposing predicate constants.
select tablename, cmd, roles, permissive,
       qual is not null as has_read_filter,
       with_check is not null as has_write_filter
from pg_policies
where schemaname = 'public'
order by tablename, cmd;

-- Summary counts identify public functions that merit a separate security review.
select count(*) filter (where p.prosecdef) as definer_count,
       count(*) filter (where p.prosecdef and has_function_privilege('anon',p.oid,'EXECUTE')) as anon_definers,
       count(*) filter (where p.prosecdef and has_function_privilege('authenticated',p.oid,'EXECUTE')) as authenticated_definers
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public';
