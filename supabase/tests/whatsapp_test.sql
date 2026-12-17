-- WhatsApp notifier tables. Run after rls_test.sql on the same database
-- (it uses the two clinics that test creates):
--   psql -v ON_ERROR_STOP=1 -f supabase/tests/supabase_stubs.sql \
--        -f supabase/migrations/20261217000000_multitenant_core.sql \
--        -f supabase/tests/rls_test.sql \
--        -f supabase/migrations/20261218000000_whatsapp_notifier.sql \
--        -f supabase/tests/whatsapp_test.sql
\set ON_ERROR_STOP 1

create function pg_temp.check(ok boolean, msg text) returns void language plpgsql as $$
begin
  if not coalesce(ok, false) then raise exception 'FAILED: %', msg; end if;
  raise notice 'ok: %', msg;
end $$;

-- Festival dates were seeded for every clinic
select pg_temp.check((select count(distinct tenant_id) from festivals) = (select count(*) from tenants),
  'festival dates seeded for every clinic');

-- The notifier (service_role) keeps one session per clinic under the same keys
begin;
set local role service_role;
insert into whatsapp_auth (tenant_id, key, value)
  select id, 'creds', jsonb_build_object('clinic', slug) from tenants;
insert into whatsapp_auth (tenant_id, key, value)
  select id, 'creds', '{"updated":true}' from tenants where slug = 'srk-city'
  on conflict (tenant_id, key) do update set value = excluded.value;
select pg_temp.check((select count(*) from whatsapp_auth where key = 'creds') = 2, 'one session per clinic');
select pg_temp.check((select value->>'clinic' from whatsapp_auth a join tenants t on t.id = a.tenant_id
                       where t.slug = 'usha-dental' and key = 'creds') = 'usha-dental',
  'updating one clinic''s session leaves the other alone');

-- Clearing one clinic's session (what the notifier does on logout)
delete from whatsapp_auth where tenant_id = (select id from tenants where slug = 'srk-city') and key <> 'wa-web-version';
select pg_temp.check((select count(*) from whatsapp_auth) = 1, 'logout of one clinic keeps the other clinic''s session');

-- "Already sent today" is per clinic
insert into whatsapp_notification_log (tenant_id, entity_type, entity_id, notification_type, sent_date)
  select id, 'job', 'birthdays', 'daily_job', current_date from tenants;
select pg_temp.check((select count(*) from whatsapp_notification_log) = 2, 'same job logged once per clinic');
insert into whatsapp_message_log (tenant_id, recipient_number, message_type, status)
  select id, '919876500001', 'test', 'sent' from tenants;
insert into monthly_promo (tenant_id, message_template) select id, 'नमस्ते {name}' from tenants;
select pg_temp.check((select count(*) from patients) >= 1, 'notifier can read patients');
update patient_consultations set feedback_sent_at = now()
 where tenant_id = (select id from tenants where slug = 'srk-city');
select pg_temp.check(not exists (select 1 from patient_consultations c join tenants t on t.id = c.tenant_id
                                   where t.slug = 'srk-city' and feedback_sent_at is null),
  'notifier can mark consultations (tenant_guard allows service_role updates)');
commit;

-- Website (anon) and admin logins can't read or write any of it
do $$
declare t text;
begin
  foreach t in array array['whatsapp_auth', 'whatsapp_message_log', 'whatsapp_notification_log', 'festivals', 'monthly_promo'] loop
    begin
      execute 'set local role anon';
      execute format('select count(*) from %I', t);
      raise exception 'FAILED: anon can read %', t;
    exception when insufficient_privilege then
      raise notice 'ok: anon cannot read %', t;
    end;
    reset role;
    begin
      perform set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a1', true);
      execute 'set local role authenticated';
      execute format('select count(*) from %I', t);
      raise exception 'FAILED: admin login can read %', t;
    exception when insufficient_privilege then
      raise notice 'ok: admin login cannot read %', t;
    end;
    reset role;
  end loop;
end $$;

select 'ALL WHATSAPP TABLE TESTS PASSED';
