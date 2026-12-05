-- Review and apply once, only in a designated disposable development project.
-- An existing object of this name causes the transaction to fail before any grants change.
begin;

create table public.foundation_probe (
  id integer primary key check (id = 1),
  marker text not null check (marker = 'seczero-phase-02')
);

alter table public.foundation_probe enable row level security;

revoke all privileges on table public.foundation_probe
  from public, anon, authenticated, service_role;

insert into public.foundation_probe (id, marker)
  values (1, 'seczero-phase-02');

grant select on table public.foundation_probe to anon;

create policy foundation_probe_read
  on public.foundation_probe
  for select to anon
  using (id = 1 and marker = 'seczero-phase-02');

-- Abort if the creating role has custom default grants to additional roles.
do $$
begin
  if exists (
    select 1
    from pg_catalog.pg_class as relation
    cross join lateral pg_catalog.aclexplode(relation.relacl) as permission
    where relation.oid = 'public.foundation_probe'::regclass
      and permission.grantee <> relation.relowner
      and (
        permission.grantee <> 'anon'::regrole
        or permission.privilege_type <> 'SELECT'
        or permission.is_grantable
      )
  ) then
    raise exception 'Unexpected privileges for the development fixture. Transaction cancelled.';
  end if;
end;
$$;

commit;
