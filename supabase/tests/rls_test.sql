-- Tenant-isolation tests. Run on a throwaway local Postgres:
--   psql -v ON_ERROR_STOP=1 -f supabase/tests/supabase_stubs.sql \
--        -f supabase/migrations/20261217000000_multitenant_core.sql -f supabase/tests/rls_test.sql
-- Every check raises an exception on failure.
\set ON_ERROR_STOP 1

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'admin@srk.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'admin@usha.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'nobody@test');

select create_tenant('srk-city', 'SRK City Hospital', 'SRK', 'hospital', 'admin@srk.test');
select create_tenant('usha-dental', 'Usha Dental', 'UMDC', 'dental', 'admin@usha.test');
update tenant_secrets set upi_id = 'srk@upi', upi_payee = 'SRK Hospital'
 where tenant_id = (select id from tenants where slug = 'srk-city');

create function pg_temp.as_user(p uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claim.sub', p::text, true);
  perform set_config('role', 'authenticated', true);
end $$;
create function pg_temp.check(ok boolean, msg text) returns void language plpgsql as $$
begin
  if not coalesce(ok, false) then raise exception 'FAILED: %', msg; end if;
  raise notice 'ok: %', msg;
end $$;

-- ── SRK admin writes data
begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
insert into doctors (name, degree, department) values ('Dr. A', 'MBBS, MS', 'Surgery');
insert into patients (name, phone) values ('Ram', '9876500001'), ('Shyam', '9876500002');
insert into patient_consultations (patient_id, doctor_id, chief_complaint)
  select p.id, d.id, 'Fever' from patients p, doctors d where p.name = 'Ram';
insert into patient_invoices (patient_id, items, total_amount)
  select id, '[{"description":"Consultation","amount":500}]', 500 from patients where name = 'Ram';
insert into patient_invoice_payments (invoice_id, amount) select id, 200 from patient_invoices;
insert into storage.objects (bucket_id, name)
  select 'patient-documents', current_tenant_id() || '/' || id || '/xray.png' from patients where name = 'Ram';
select pg_temp.check((select string_agg(patient_code, ',' order by patient_code) from patients) = 'SRK-P-000001,SRK-P-000002',
  'SRK patient codes are SRK-P-000001..2');
select pg_temp.check((select invoice_number from patient_invoices) = 'SRK-INV-000001', 'SRK invoice number');
select pg_temp.check((select status from patient_invoices) = 'partial' and (select paid_amount from patient_invoices) = 200,
  'installment makes invoice partial');
update patient_invoices set total_amount = 200;
select pg_temp.check((select status from patient_invoices) = 'paid', 'lowering total to paid amount marks it paid');
update patients set patient_code = 'HACK', tenant_id = (select id from tenants where slug = 'usha-dental') where name = 'Shyam';
select pg_temp.check((select patient_code from patients where name = 'Shyam') = 'SRK-P-000002', 'patient_code is frozen');
select pg_temp.check((select count(*) from patients) = 2, 'tenant_id cannot be moved by update');
commit;

-- ── Usha admin sees none of it
begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
select pg_temp.check((select count(*) from patients) = 0, 'Usha sees 0 SRK patients');
select pg_temp.check((select count(*) from patient_invoices) = 0, 'Usha sees 0 SRK invoices');
select pg_temp.check((select count(*) from patient_consultations) = 0, 'Usha sees 0 SRK consultations');
select pg_temp.check((select count(*) from storage.objects) = 0, 'Usha sees 0 SRK files');
update patients set name = 'X';
delete from patients;
insert into patients (name, phone) values ('Sita', '9000000001');
select pg_temp.check((select patient_code from patients) = 'UMDC-P-000001', 'Usha has its own code series');
commit;

begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
do $$ begin
  insert into patients (tenant_id, name, phone) values ((select id from tenants where slug = 'srk-city'), 'Spy', '1');
  raise exception 'FAILED: inserted into another tenant';
exception when insufficient_privilege then raise notice 'ok: cannot insert with another tenant_id';
end $$;
do $$ begin
  -- consultation pointing at an SRK patient id (composite FK blocks it)
  insert into patient_consultations (patient_id, chief_complaint)
  select id, 'x' from patients where false
  union all select '00000000-0000-0000-0000-000000000000'::uuid, 'x';
  raise exception 'FAILED: dangling patient';
exception when foreign_key_violation then raise notice 'ok: composite FK rejects foreign patient';
end $$;
do $$ begin
  insert into storage.objects (bucket_id, name)
  values ('patient-documents', (select id from tenants where slug = 'srk-city') || '/x/y.png');
  raise exception 'FAILED: uploaded into another tenant folder';
exception when insufficient_privilege then raise notice 'ok: storage path must start with own tenant id';
end $$;
select pg_temp.check((select count(*) from tenant_secrets) = 1, 'Usha owner sees only its own secrets row');
update tenants set name = 'Usha Dental Clinic';
select pg_temp.check((select count(*) from tenants where name = 'Usha Dental Clinic') = 1
  and (select name from tenants where slug = 'srk-city') = 'SRK City Hospital', 'admin edits only own clinic profile');
do $$ begin
  update tenants set code_prefix = 'SRK';
  raise exception 'FAILED: changed code_prefix';
exception when insufficient_privilege then raise notice 'ok: code_prefix/slug not editable from app';
end $$;
do $$ begin
  insert into tenant_members (user_id, tenant_id) values (auth.uid(), (select id from tenants where slug = 'srk-city'));
  raise exception 'FAILED: joined another tenant';
exception when insufficient_privilege then raise notice 'ok: cannot add self to another clinic';
end $$;
commit;

-- Public content of one clinic is not visible to another clinic's admin
begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
insert into testimonials (name, review, visible, featured) values ('Usha fan', 'Great', true, true);
update popup_settings set enabled = true;
commit;
begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
select pg_temp.check((select count(*) from testimonials) = 0, 'SRK admin does not see Usha public testimonials');
select pg_temp.check((select count(*) from popup_settings) = 1, 'SRK admin sees only own popup row (.single() safe)');
commit;
begin;
set local role anon;
select pg_temp.check((select count(*) from testimonials where tenant_id = (select id from tenants where slug = 'usha-dental')) = 1,
  'website (anon) reads visible testimonials by tenant');
select pg_temp.check((select count(*) from popup_settings) = 1, 'anon reads only enabled popups');
commit;

-- SRK data survived Usha's update/delete attempts
begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
select pg_temp.check((select count(*) from patients where name in ('Ram', 'Shyam')) = 2, 'SRK data untouched by Usha');
select pg_temp.check((select count(*) from admin_notes) = 1 and (select count(*) from popup_settings) = 1,
  'singleton rows: exactly one per tenant');
commit;

-- ── User with no tenant sees nothing
begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000c1');
select pg_temp.check((select count(*) from patients) = 0, 'non-member sees no patients');
do $$ begin
  insert into patients (name, phone) values ('x', '1');
  raise exception 'FAILED: non-member inserted';
exception when not_null_violation or insufficient_privilege then raise notice 'ok: non-member cannot insert';
end $$;
commit;

-- ── Anonymous: website booking + portal
begin;
set local role anon;
select pg_temp.check((select count(*) from patients) = 0, 'anon reads no patients');
select pg_temp.check((select count(*) from appointments) = 0, 'anon reads no appointments');
select pg_temp.check((public_book_appointment('srk-city', 'Ram', '+91 98765 00001', null, 'Surgery', 'hi', null, null)->>'ok')::boolean,
  'website booking works');
select pg_temp.check(public_book_appointment('nope', 'A', '9876500001')->>'error' = 'unknown_tenant', 'unknown tenant rejected');
select pg_temp.check((patient_portal_login('usha-dental', 'SRK-P-000001', '0001')->>'ok')::boolean = false,
  'SRK patient cannot log into Usha portal');
select pg_temp.check((patient_portal_login('srk-city', '1', '9999')->>'error') = 'invalid', 'wrong password rejected');
create temp table tok as select (patient_portal_login('srk-city', '1', '0001')->>'token')::uuid as t;
select pg_temp.check((select t from tok) is not null, 'portal login with short code "1" + last 4 digits');
select pg_temp.check((select jsonb_array_length(patient_portal_data(t)->'appointments') from tok) = 1,
  'portal shows the website booking (matched by phone)');
select pg_temp.check((select patient_portal_data(t)->'consultations'->0->'doctor'->>'name' from tok) = 'Dr. A',
  'portal consultation includes doctor');
select pg_temp.check((select patient_portal_data(t)->'clinic'->>'name' from tok) = 'SRK City Hospital', 'portal gets clinic branding');
select pg_temp.check((select patient_portal_data(t) ? 'tenant_id' from tok) = false, 'no tenant ids leak');
select set_config('request.headers', json_build_object('x-portal-token', (select t from tok))::text, true);
select pg_temp.check((select count(*) from storage.objects) = 1, 'portal patient sees own document');
commit;

begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
select pg_temp.check((select count(*) from appointments where source = 'website' and patient_id is not null) = 1,
  'SRK admin sees website booking linked to existing patient');
commit;
begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000b1');
select pg_temp.check((select count(*) from appointments) = 0, 'Usha does not see SRK booking');
commit;

-- Delete cascades inside the tenant
begin;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1');
delete from patients where name = 'Ram';
select pg_temp.check((select count(*) from patient_invoices) = 0 and (select count(*) from patient_consultations) = 0,
  'deleting a patient removes their records');
select pg_temp.check((select patient_id from appointments) is null, 'appointment kept, patient link cleared');
commit;

\echo ALL RLS TESTS PASSED
