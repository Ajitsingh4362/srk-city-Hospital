-- ════════════════════════════════════════════════════════════════════
-- MULTI-TENANT CLINIC PLATFORM — core schema
--
-- One Supabase project serves many clinics/hospitals ("tenants").
-- Every row carries tenant_id and Row Level Security keeps each clinic
-- inside its own data:
--   • An admin login (auth.users) belongs to a tenant via tenant_members.
--   • current_tenant_id() resolves the logged-in admin's tenant.
--   • Every table's policy is  tenant_id = current_tenant_id().
--   • A trigger stamps tenant_id on insert and freezes it on update, so the
--     app never has to send it (and can never move a row to another clinic).
--   • Child rows reference (parent_id, tenant_id), so a row can never point
--     at another clinic's patient/invoice even by a guessed id.
--   • The public website and the patient portal use SECURITY DEFINER
--     functions that take the tenant slug / a portal session token.
--   • Storage objects live under "<tenant_id>/..." and policies check it.
--
-- Run in Supabase → SQL Editor on a NEW project (or `supabase db push`).
-- Then add clinics with  select create_tenant(...)  (see bottom).
-- ════════════════════════════════════════════════════════════════════

create extension if not exists pgcrypto;

-- ─────────────────────────────────────────────────────────────
-- 1) TENANTS
-- ─────────────────────────────────────────────────────────────
create table if not exists tenants (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,40}$'),
  name text not null,
  name_hi text,                -- used in Hindi WhatsApp messages
  short_name text,
  kind text not null default 'hospital' check (kind in ('hospital', 'dental', 'clinic')),
  tagline text,
  address text,
  phones text[] not null default '{}',
  whatsapp text,
  email text,
  website text,
  logo_url text,
  primary_color text not null default '#0f2557',
  accent_color text not null default '#e8701a',
  notifier_url text,           -- optional WhatsApp notifier service for this clinic
  -- Patient IDs look like  <prefix>-P-000001, bills <prefix>-INV-000001
  code_prefix text not null unique check (code_prefix ~ '^[A-Z0-9]{2,8}$'),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Values the website/portal must not see (UPI ID)
create table if not exists tenant_secrets (
  tenant_id uuid primary key references tenants(id) on delete cascade,
  upi_id text,
  upi_payee text,
  updated_at timestamptz not null default now()
);

-- Running numbers for patient codes / invoice numbers, per tenant
create table if not exists tenant_counters (
  tenant_id uuid not null references tenants(id) on delete cascade,
  kind text not null,
  value bigint not null default 0,
  primary key (tenant_id, kind)
);

-- Which admin login belongs to which clinic
create table if not exists tenant_members (
  user_id uuid not null references auth.users(id) on delete cascade,
  tenant_id uuid not null references tenants(id) on delete cascade,
  role text not null default 'admin' check (role in ('owner', 'admin', 'staff')),
  created_at timestamptz not null default now(),
  primary key (user_id, tenant_id)
);
create index if not exists idx_tenant_members_tenant on tenant_members(tenant_id);

-- ─────────────────────────────────────────────────────────────
-- 2) TENANT RESOLUTION
-- A user normally belongs to one clinic. If they belong to several, the
-- app sends the chosen one in the 'x-tenant-id' header; it is honoured
-- only if the user really is a member of it.
-- ─────────────────────────────────────────────────────────────
create or replace function current_tenant_id() returns uuid
language plpgsql stable security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_hdr text;
  v_tid uuid;
begin
  if v_uid is null then return null; end if;
  begin
    v_hdr := nullif(current_setting('request.headers', true)::json ->> 'x-tenant-id', '');
  exception when others then v_hdr := null;
  end;
  select tm.tenant_id into v_tid
    from tenant_members tm join tenants t on t.id = tm.tenant_id and t.active
   where tm.user_id = v_uid
     and (v_hdr is null or tm.tenant_id::text = v_hdr)
   order by tm.created_at
   limit 1;
  return v_tid;
end;
$$;

create or replace function current_tenant_role() returns text
language sql stable security definer set search_path = public as $$
  select role from tenant_members where user_id = auth.uid() and tenant_id = current_tenant_id();
$$;

create or replace function is_tenant_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(current_tenant_role() in ('owner', 'admin'), false);
$$;

-- Stamp tenant_id on insert (admin logins), freeze it on update.
-- SECURITY DEFINER functions / service_role (no logged-in admin) must
-- supply tenant_id themselves.
create or replace function tenant_guard() returns trigger
language plpgsql as $$
declare
  v_tid uuid := current_tenant_id();
begin
  if tg_op = 'INSERT' then
    -- RLS "with check" rejects any tenant_id other than the admin's own
    new.tenant_id := coalesce(new.tenant_id, v_tid);
  else
    new.tenant_id := old.tenant_id;
  end if;
  return new;
end;
$$;

-- Next running number for a tenant (atomic)
create or replace function next_tenant_number(p_tenant uuid, p_kind text) returns bigint
language plpgsql security definer set search_path = public as $$
declare v bigint;
begin
  insert into tenant_counters (tenant_id, kind, value) values (p_tenant, p_kind, 1)
  on conflict (tenant_id, kind) do update set value = tenant_counters.value + 1
  returning value into v;
  return v;
end;
$$;
revoke all on function next_tenant_number(uuid, text) from public, anon, authenticated;

-- ─────────────────────────────────────────────────────────────
-- 3) DOCTORS (a hospital has many; prescriptions print the doctor)
-- ─────────────────────────────────────────────────────────────
create table if not exists doctors (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  name text not null,
  degree text,
  qualifications text[] not null default '{}',
  department text,
  registration_no text,
  phone text,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  unique (id, tenant_id)
);
create index if not exists idx_doctors_tenant on doctors(tenant_id);

-- ─────────────────────────────────────────────────────────────
-- 4) PATIENTS & CLINICAL RECORDS
-- ─────────────────────────────────────────────────────────────
create table if not exists patients (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  patient_code text not null,
  name text not null,
  phone text not null,
  email text,
  age int,
  date_of_birth date,
  gender text,
  blood_group text,
  address text,
  occupation text,
  referred_by text,
  emergency_contact_name text,
  emergency_contact_phone text,
  avatar_color text default '#2457b0',
  tags text[] not null default '{}',
  status text not null default 'active' check (status in ('active', 'inactive', 'completed')),
  created_at timestamptz not null default now(),
  unique (id, tenant_id),
  unique (tenant_id, patient_code)
);
create index if not exists idx_patients_tenant_created on patients(tenant_id, created_at desc);
create index if not exists idx_patients_tenant_phone on patients(tenant_id, phone);

create or replace function set_patient_code() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.patient_code is null or new.patient_code = '' then
    new.patient_code := (select code_prefix from tenants where id = new.tenant_id)
      || '-P-' || lpad(next_tenant_number(new.tenant_id, 'patient')::text, 6, '0');
  end if;
  return new;
end;
$$;

create table if not exists patient_medical_history (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  patient_id uuid not null unique,
  chief_complaint text,
  past_medical_history text,
  family_history text,
  allergies text,
  current_medications text,
  lifestyle_notes text,
  diet_type text,
  sleep_pattern text,
  stress_level text,
  created_at timestamptz not null default now(),
  foreign key (patient_id, tenant_id) references patients(id, tenant_id) on delete cascade
);

create table if not exists patient_consultations (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  patient_id uuid not null,
  doctor_id uuid,
  department text,
  date date not null default current_date,
  chief_complaint text,
  observations text,
  diagnosis text,
  vitals jsonb,
  prescription text,
  medicines jsonb,
  follow_up_date date,
  follow_up_notes text,
  consultation_type text not null default 'in-person',
  last_reminder_sent_date date,
  feedback_sent_at timestamptz,
  resolution_followup_sent_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (patient_id, tenant_id) references patients(id, tenant_id) on delete cascade,
  foreign key (doctor_id, tenant_id) references doctors(id, tenant_id) on delete set null (doctor_id)
);
create index if not exists idx_consult_patient on patient_consultations(patient_id, date desc);
create index if not exists idx_consult_tenant_followup on patient_consultations(tenant_id, follow_up_date);

create table if not exists patient_invoices (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  patient_id uuid not null,
  invoice_number text,
  date date not null default current_date,
  items jsonb not null default '[]',
  discount_amount numeric not null default 0,
  discount_reason text,
  total_amount numeric not null default 0,
  paid_amount numeric not null default 0,
  status text not null default 'unpaid' check (status in ('unpaid', 'partial', 'paid')),
  notes text,
  last_edited_at timestamptz,
  created_at timestamptz not null default now(),
  unique (id, tenant_id),
  foreign key (patient_id, tenant_id) references patients(id, tenant_id) on delete cascade
);
create index if not exists idx_invoices_patient on patient_invoices(patient_id);
create index if not exists idx_invoices_tenant_date on patient_invoices(tenant_id, date);

create or replace function set_invoice_number() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.invoice_number is null or new.invoice_number = '' then
    new.invoice_number := (select code_prefix from tenants where id = new.tenant_id)
      || '-INV-' || lpad(next_tenant_number(new.tenant_id, 'invoice')::text, 6, '0');
  end if;
  return new;
end;
$$;

create table if not exists patient_invoice_payments (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  invoice_id uuid not null,
  amount numeric not null check (amount > 0),
  paid_on date not null default current_date,
  note text,
  created_at timestamptz not null default now(),
  foreign key (invoice_id, tenant_id) references patient_invoices(id, tenant_id) on delete cascade
);
create index if not exists idx_invoice_payments_invoice on patient_invoice_payments(invoice_id);

-- Keep invoice paid_amount/status in sync with its installments
create or replace function recalc_invoice_paid_amount() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_invoice uuid := coalesce(new.invoice_id, old.invoice_id);
  v_total numeric;
  v_paid numeric;
begin
  select coalesce(sum(amount), 0) into v_paid from patient_invoice_payments where invoice_id = v_invoice;
  select total_amount into v_total from patient_invoices where id = v_invoice;
  update patient_invoices
     set paid_amount = least(v_paid, v_total),
         status = case when v_paid >= v_total and v_total > 0 then 'paid'
                       when v_paid > 0 then 'partial' else 'unpaid' end
   where id = v_invoice;
  return null;
end;
$$;

-- Editing an invoice's total re-derives its status from what was paid
create or replace function invoice_status_on_total_change() returns trigger
language plpgsql as $$
declare v_paid numeric;
begin
  if new.total_amount is distinct from old.total_amount then
    select coalesce(sum(amount), 0) into v_paid from patient_invoice_payments where invoice_id = new.id;
    new.paid_amount := least(v_paid, new.total_amount);
    new.status := case when v_paid >= new.total_amount and new.total_amount > 0 then 'paid'
                       when v_paid > 0 then 'partial' else 'unpaid' end;
  end if;
  return new;
end;
$$;

create table if not exists patient_documents (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  patient_id uuid not null,
  name text,
  file_url text not null,        -- storage path "<tenant_id>/<patient_id>/<file>"
  file_type text,
  created_at timestamptz not null default now(),
  foreign key (patient_id, tenant_id) references patients(id, tenant_id) on delete cascade
);
create index if not exists idx_documents_patient on patient_documents(patient_id);

create table if not exists patient_notes (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  patient_id uuid not null,
  note text not null,
  note_type text not null default 'general',
  created_at timestamptz not null default now(),
  foreign key (patient_id, tenant_id) references patients(id, tenant_id) on delete cascade
);
create index if not exists idx_notes_patient on patient_notes(patient_id);

-- ─────────────────────────────────────────────────────────────
-- 5) APPOINTMENTS
-- ─────────────────────────────────────────────────────────────
create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  patient_id uuid,
  doctor_id uuid,
  name text not null,
  phone text not null,
  email text,
  service text,
  message text,
  preferred_date date,
  preferred_time text,
  source text not null default 'admin',   -- website | portal | admin
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
  admin_notes text,
  created_at timestamptz not null default now(),
  foreign key (patient_id, tenant_id) references patients(id, tenant_id) on delete set null (patient_id),
  foreign key (doctor_id, tenant_id) references doctors(id, tenant_id) on delete set null (doctor_id)
);
create index if not exists idx_appointments_tenant_status on appointments(tenant_id, status, created_at desc);
create index if not exists idx_appointments_tenant_date on appointments(tenant_id, preferred_date);

-- ─────────────────────────────────────────────────────────────
-- 6) OTHER ADMIN DATA
-- ─────────────────────────────────────────────────────────────
create table if not exists old_patients (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  name text not null,
  address text,
  age int,
  phone text not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_old_patients_tenant on old_patients(tenant_id);

create table if not exists prescription_templates (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  name text not null,
  category text not null default 'General',
  condition_tags text[] not null default '{}',
  medicines jsonb not null default '[]',
  instructions text,
  follow_up_duration text,
  use_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_rx_templates_tenant on prescription_templates(tenant_id);

-- One row per tenant (created with the tenant)
create table if not exists admin_notes (
  tenant_id uuid primary key default current_tenant_id() references tenants(id) on delete cascade,
  content text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists admin_sessions (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  device_name text,
  browser text,
  os text,
  ip text,
  city text,
  region text,
  country text,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  revoked boolean not null default false
);
create index if not exists idx_admin_sessions_tenant on admin_sessions(tenant_id, created_at desc);

-- ─────────────────────────────────────────────────────────────
-- 7) WEBSITE CONTENT (public read, admin write)
-- ─────────────────────────────────────────────────────────────
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  name text not null,
  location text,
  program text,
  rating int not null default 5 check (rating between 1 and 5),
  review text,
  avatar_color text,
  photo_url text,
  visible boolean not null default true,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists idx_testimonials_tenant on testimonials(tenant_id, sort_order);

create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  question text not null,
  answer text not null,
  category text not null default 'General',
  visible boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists idx_faqs_tenant on faqs(tenant_id, sort_order);

create table if not exists gallery_categories (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  name text not null,
  slug text not null,
  sort_order int not null default 0,
  unique (tenant_id, slug)
);

create table if not exists gallery (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  image_url text not null,
  title text,
  category text not null default 'general',
  sort_order int not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists idx_gallery_tenant on gallery(tenant_id, sort_order);

create table if not exists blog_categories (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  name text not null,
  slug text not null,
  unique (tenant_id, slug)
);

create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null default current_tenant_id() references tenants(id) on delete cascade,
  title text not null,
  slug text not null,
  excerpt text,
  content text,
  cover_image text,
  category text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  unique (tenant_id, slug)
);
create index if not exists idx_blog_tenant on blog_posts(tenant_id, published, published_at desc);

-- One row per tenant (created with the tenant)
create table if not exists popup_settings (
  tenant_id uuid primary key default current_tenant_id() references tenants(id) on delete cascade,
  title text not null default 'Book a consultation',
  subtitle text,
  enabled boolean not null default false,
  delay_seconds int not null default 4 check (delay_seconds between 0 and 60),
  updated_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- 8) PATIENT PORTAL tables (never read directly; RPCs only)
-- ─────────────────────────────────────────────────────────────
create table if not exists patient_portal_sessions (
  token uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants(id) on delete cascade,
  patient_id uuid not null,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '30 days',
  foreign key (patient_id, tenant_id) references patients(id, tenant_id) on delete cascade
);
create index if not exists idx_portal_sessions_patient on patient_portal_sessions(patient_id);

create table if not exists patient_portal_login_attempts (
  id bigserial primary key,
  tenant_id uuid not null references tenants(id) on delete cascade,
  patient_code text not null,
  success boolean not null,
  attempted_at timestamptz not null default now()
);
create index if not exists idx_portal_attempts on patient_portal_login_attempts(tenant_id, patient_code, attempted_at desc);

-- Website booking spam guard
create table if not exists public_booking_log (
  id bigserial primary key,
  tenant_id uuid not null references tenants(id) on delete cascade,
  phone10 text not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_public_booking_log on public_booking_log(tenant_id, phone10, created_at desc);

-- ─────────────────────────────────────────────────────────────
-- 9) TRIGGERS
-- ─────────────────────────────────────────────────────────────
do $$
declare t text;
begin
  foreach t in array array[
    'doctors', 'patients', 'patient_medical_history', 'patient_consultations', 'patient_invoices',
    'patient_invoice_payments', 'patient_documents', 'patient_notes', 'appointments', 'old_patients',
    'prescription_templates', 'admin_notes', 'admin_sessions', 'testimonials', 'faqs',
    'gallery_categories', 'gallery', 'blog_categories', 'blog_posts', 'popup_settings'
  ] loop
    execute format('drop trigger if exists trg_00_tenant_guard on %I', t);
    execute format('create trigger trg_00_tenant_guard before insert or update on %I for each row execute function tenant_guard()', t);
  end loop;
end $$;

-- (trigger names sort alphabetically: tenant guard runs first, so codes see the right tenant)
drop trigger if exists trg_10_patient_code on patients;
create trigger trg_10_patient_code before insert on patients
for each row execute function set_patient_code();

drop trigger if exists trg_10_invoice_number on patient_invoices;
create trigger trg_10_invoice_number before insert on patient_invoices
for each row execute function set_invoice_number();

drop trigger if exists trg_20_invoice_status on patient_invoices;
create trigger trg_20_invoice_status before update on patient_invoices
for each row execute function invoice_status_on_total_change();

drop trigger if exists trg_recalc_invoice_paid on patient_invoice_payments;
create trigger trg_recalc_invoice_paid after insert or update or delete on patient_invoice_payments
for each row execute function recalc_invoice_paid_amount();

-- Patient codes and invoice numbers can't be edited (the form re-sends them)
create or replace function freeze_codes() returns trigger language plpgsql as $$
begin
  if tg_table_name = 'patients' then new.patient_code := old.patient_code;
  elsif tg_table_name = 'patient_invoices' then new.invoice_number := old.invoice_number;
  end if;
  return new;
end;
$$;
drop trigger if exists trg_05_freeze_code on patients;
create trigger trg_05_freeze_code before update on patients for each row execute function freeze_codes();
drop trigger if exists trg_05_freeze_code on patient_invoices;
create trigger trg_05_freeze_code before update on patient_invoices for each row execute function freeze_codes();

-- ─────────────────────────────────────────────────────────────
-- 10) ROW LEVEL SECURITY
-- ─────────────────────────────────────────────────────────────
-- Table access for the API roles. Supabase usually grants this by default,
-- but projects created with "expose new tables" turned off don't. RLS below
-- is what limits each role to its own rows; the revokes further down remove
-- access to the internal tables again.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant select on tenants, testimonials, faqs, gallery, gallery_categories, blog_categories,
  blog_posts, popup_settings, doctors to anon;

alter table tenants enable row level security;
alter table tenant_secrets enable row level security;
alter table tenant_counters enable row level security;
alter table tenant_members enable row level security;

-- Tenant profile (name, logo, phones) is public: the website and portal show it.
drop policy if exists tenants_public_read on tenants;
create policy tenants_public_read on tenants for select to anon, authenticated using (active);
drop policy if exists tenants_admin_update on tenants;
create policy tenants_admin_update on tenants for update to authenticated
  using (id = current_tenant_id() and is_tenant_admin())
  with check (id = current_tenant_id());

drop policy if exists tenant_secrets_admin on tenant_secrets;
create policy tenant_secrets_admin on tenant_secrets for all to authenticated
  using (tenant_id = current_tenant_id() and is_tenant_admin())
  with check (tenant_id = current_tenant_id() and is_tenant_admin());

drop policy if exists tenant_members_read on tenant_members;
create policy tenant_members_read on tenant_members for select to authenticated
  using (user_id = auth.uid() or (tenant_id = current_tenant_id() and is_tenant_admin()));

-- Tenant slug/prefix/active are not changed from the app (only profile columns)
revoke insert, update, delete on tenants from anon, authenticated;
grant update (name, name_hi, short_name, kind, tagline, address, phones, whatsapp, email, website,
              logo_url, primary_color, accent_color, notifier_url) on tenants to authenticated;
revoke insert, update, delete on tenant_members from anon, authenticated;

-- Admin tables: everything inside the admin's own tenant
do $$
declare t text;
begin
  foreach t in array array[
    'doctors', 'patients', 'patient_medical_history', 'patient_consultations', 'patient_invoices',
    'patient_invoice_payments', 'patient_documents', 'patient_notes', 'appointments', 'old_patients',
    'prescription_templates', 'admin_notes', 'testimonials', 'faqs',
    'gallery_categories', 'gallery', 'blog_categories', 'blog_posts', 'popup_settings'
  ] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists tenant_isolation on %I', t);
    execute format(
      'create policy tenant_isolation on %I for all to authenticated '
      'using (tenant_id = current_tenant_id()) with check (tenant_id = current_tenant_id())', t);
  end loop;
end $$;

-- Devices: each admin sees/revokes their own sessions; clinic admins see all of their clinic's
alter table admin_sessions enable row level security;
drop policy if exists admin_sessions_own on admin_sessions;
create policy admin_sessions_own on admin_sessions for all to authenticated
  using (tenant_id = current_tenant_id() and (user_id = auth.uid() or is_tenant_admin()))
  with check (tenant_id = current_tenant_id() and user_id = auth.uid());

-- Public website reads (anon only, filtered by tenant_id in the query). Not for
-- 'authenticated': an admin must never see another clinic's rows, even public ones.
drop policy if exists public_read on testimonials;
create policy public_read on testimonials for select to anon using (visible);
drop policy if exists public_read on faqs;
create policy public_read on faqs for select to anon using (visible);
drop policy if exists public_read on gallery;
create policy public_read on gallery for select to anon using (visible);
drop policy if exists public_read on gallery_categories;
create policy public_read on gallery_categories for select to anon using (true);
drop policy if exists public_read on blog_categories;
create policy public_read on blog_categories for select to anon using (true);
drop policy if exists public_read on blog_posts;
create policy public_read on blog_posts for select to anon using (published);
drop policy if exists public_read on popup_settings;
create policy public_read on popup_settings for select to anon using (enabled);
drop policy if exists public_read on doctors;
create policy public_read on doctors for select to anon using (active);

-- Portal / internal tables: no direct access at all
alter table patient_portal_sessions enable row level security;
alter table patient_portal_login_attempts enable row level security;
alter table public_booking_log enable row level security;
revoke all on patient_portal_sessions, patient_portal_login_attempts, public_booking_log, tenant_counters
  from anon, authenticated;
revoke all on tenant_secrets from anon;

-- ─────────────────────────────────────────────────────────────
-- 11) PUBLIC WEBSITE BOOKING  (anon)
-- ─────────────────────────────────────────────────────────────
create or replace function public_book_appointment(
  p_tenant_slug text, p_name text, p_phone text, p_email text default null,
  p_service text default null, p_message text default null,
  p_preferred_date date default null, p_preferred_time text default null
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_tid uuid;
  v_phone10 text := right(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g'), 10);
  v_count int;
  v_pid uuid;
  v_id uuid;
begin
  select id into v_tid from tenants where slug = p_tenant_slug and active;
  if v_tid is null then return jsonb_build_object('ok', false, 'error', 'unknown_tenant'); end if;
  if nullif(trim(coalesce(p_name, '')), '') is null or v_phone10 !~ '^[6-9][0-9]{9}$' then
    return jsonb_build_object('ok', false, 'error', 'invalid');
  end if;
  if p_preferred_date is not null and p_preferred_date < (now() at time zone 'Asia/Kolkata')::date then
    return jsonb_build_object('ok', false, 'error', 'past_date');
  end if;

  select count(*) into v_count from public_booking_log
   where tenant_id = v_tid and phone10 = v_phone10 and created_at > now() - interval '1 day';
  if v_count >= 5 then return jsonb_build_object('ok', false, 'error', 'too_many'); end if;
  insert into public_booking_log (tenant_id, phone10) values (v_tid, v_phone10);

  -- Link to an existing patient with the same mobile number
  select id into v_pid from patients
   where tenant_id = v_tid and right(regexp_replace(phone, '\D', '', 'g'), 10) = v_phone10
   order by created_at limit 1;

  insert into appointments (tenant_id, patient_id, name, phone, email, service, message,
                            preferred_date, preferred_time, source, status)
  values (v_tid, v_pid, left(trim(p_name), 100), v_phone10, nullif(left(trim(coalesce(p_email, '')), 200), ''),
          nullif(left(trim(coalesce(p_service, '')), 200), ''), nullif(left(trim(coalesce(p_message, '')), 1000), ''),
          p_preferred_date, nullif(left(trim(coalesce(p_preferred_time, '')), 40), ''), 'website', 'pending')
  returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

-- ─────────────────────────────────────────────────────────────
-- 12) PATIENT PORTAL
-- Login: tenant slug + Patient ID (e.g. SRK-P-000123) + last 4 digits of mobile
-- ─────────────────────────────────────────────────────────────
create or replace function portal_normalize_code(p_prefix text, p_input text) returns text
language sql immutable as $$
  select case
    when regexp_replace(coalesce(p_input, ''), '\s', '', 'g') ~ '^[0-9]+$'
      then p_prefix || '-P-' || lpad(regexp_replace(p_input, '\s', '', 'g'), 6, '0')
    else upper(regexp_replace(coalesce(p_input, ''), '\s', '', 'g'))
  end;
$$;

create or replace function portal_session(p_token uuid, out tenant_id uuid, out patient_id uuid)
language plpgsql security definer set search_path = public as $$
begin
  select s.tenant_id, s.patient_id into tenant_id, patient_id
    from patient_portal_sessions s where s.token = p_token and s.expires_at > now();
  if patient_id is not null then
    update patient_portal_sessions set last_seen_at = now() where token = p_token;
  end if;
end;
$$;
revoke all on function portal_session(uuid) from public, anon, authenticated;

create or replace function patient_portal_login(p_tenant_slug text, p_patient_code text, p_password text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_tenant tenants%rowtype;
  v_code text;
  v_pass text := regexp_replace(coalesce(p_password, ''), '\D', '', 'g');
  v_patient patients%rowtype;
  v_fails int;
  v_token uuid;
begin
  select * into v_tenant from tenants where slug = p_tenant_slug and active;
  if v_tenant.id is null then return jsonb_build_object('ok', false, 'error', 'invalid'); end if;
  v_code := portal_normalize_code(v_tenant.code_prefix, p_patient_code);
  if v_code = '' or v_pass = '' then return jsonb_build_object('ok', false, 'error', 'missing'); end if;

  select count(*) into v_fails from patient_portal_login_attempts
   where tenant_id = v_tenant.id and patient_code = v_code and success = false
     and attempted_at > now() - interval '15 minutes';
  if v_fails >= 5 then return jsonb_build_object('ok', false, 'error', 'locked'); end if;

  select * into v_patient from patients
   where tenant_id = v_tenant.id and upper(patient_code) = v_code limit 1;

  if v_patient.id is null
     or length(regexp_replace(coalesce(v_patient.phone, ''), '\D', '', 'g')) < 4
     or right(regexp_replace(v_patient.phone, '\D', '', 'g'), 4) <> v_pass then
    insert into patient_portal_login_attempts (tenant_id, patient_code, success) values (v_tenant.id, v_code, false);
    return jsonb_build_object('ok', false, 'error', 'invalid');
  end if;

  insert into patient_portal_login_attempts (tenant_id, patient_code, success) values (v_tenant.id, v_code, true);
  delete from patient_portal_sessions where expires_at < now();
  insert into patient_portal_sessions (tenant_id, patient_id) values (v_tenant.id, v_patient.id)
  returning token into v_token;

  return jsonb_build_object('ok', true, 'token', v_token, 'name', v_patient.name, 'patient_code', v_patient.patient_code);
end;
$$;

create or replace function patient_portal_logout(p_token uuid) returns void
language sql security definer set search_path = public as $$
  delete from patient_portal_sessions where token = p_token;
$$;

create or replace function patient_portal_data(p_token uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_tid uuid;
  v_pid uuid;
  v_phone10 text;
  v_result jsonb;
begin
  select tenant_id, patient_id into v_tid, v_pid from portal_session(p_token);
  if v_pid is null then return jsonb_build_object('ok', false, 'error', 'session_expired'); end if;

  select right(regexp_replace(coalesce(phone, ''), '\D', '', 'g'), 10) into v_phone10 from patients where id = v_pid;

  select jsonb_build_object(
    'ok', true,
    'clinic', (select jsonb_build_object('name', t.name, 'name_hi', t.name_hi, 'short_name', t.short_name, 'kind', t.kind,
                 'code_prefix', t.code_prefix, 'logo_url', t.logo_url, 'phones', t.phones, 'whatsapp', t.whatsapp, 'address', t.address,
                 'email', t.email, 'website', t.website,
                 'primary_color', t.primary_color, 'accent_color', t.accent_color,
                 'has_upi', exists (select 1 from tenant_secrets s where s.tenant_id = t.id and s.upi_id is not null))
               from tenants t where t.id = v_tid),
    'patient', (select jsonb_build_object(
        'id', p.id, 'patient_code', p.patient_code, 'name', p.name, 'phone', p.phone, 'email', p.email,
        'age', p.age, 'gender', p.gender, 'blood_group', p.blood_group, 'address', p.address,
        'occupation', p.occupation, 'referred_by', p.referred_by, 'status', p.status, 'created_at', p.created_at)
      from patients p where p.id = v_pid),
    'medical', (select to_jsonb(m) - 'patient_id' - 'tenant_id' from patient_medical_history m where m.patient_id = v_pid limit 1),
    'consultations', coalesce((
      select jsonb_agg((to_jsonb(c) - 'tenant_id') || jsonb_build_object('doctor',
               (select jsonb_build_object('name', d.name, 'degree', d.degree, 'department', d.department)
                  from doctors d where d.id = c.doctor_id))
             order by c.date desc nulls last)
        from patient_consultations c where c.patient_id = v_pid), '[]'::jsonb),
    'invoices', coalesce((
      select jsonb_agg((to_jsonb(i) - 'tenant_id') || jsonb_build_object('payments', coalesce((
               select jsonb_agg(to_jsonb(pp) - 'tenant_id' order by pp.paid_on desc)
                 from patient_invoice_payments pp where pp.invoice_id = i.id), '[]'::jsonb))
             order by i.date desc nulls last)
        from patient_invoices i where i.patient_id = v_pid), '[]'::jsonb),
    'documents', coalesce((
      select jsonb_agg(jsonb_build_object('id', d.id, 'name', d.name, 'file_url', d.file_url,
               'file_type', d.file_type, 'created_at', d.created_at) order by d.created_at desc)
        from patient_documents d where d.patient_id = v_pid), '[]'::jsonb),
    'appointments', coalesce((
      select jsonb_agg(jsonb_build_object('id', a.id, 'service', a.service, 'message', a.message,
               'preferred_date', a.preferred_date, 'preferred_time', a.preferred_time,
               'status', a.status, 'created_at', a.created_at) order by a.created_at desc)
        from appointments a
       where a.tenant_id = v_tid
         and (a.patient_id = v_pid
              or (length(v_phone10) = 10 and right(regexp_replace(coalesce(a.phone, ''), '\D', '', 'g'), 10) = v_phone10))
    ), '[]'::jsonb)
  ) into v_result;
  return v_result;
end;
$$;

create or replace function patient_portal_book_appointment(
  p_token uuid, p_service text, p_message text, p_preferred_date date, p_preferred_time text
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_tid uuid;
  v_pid uuid;
  v_patient patients%rowtype;
  v_today int;
  v_id uuid;
begin
  select tenant_id, patient_id into v_tid, v_pid from portal_session(p_token);
  if v_pid is null then return jsonb_build_object('ok', false, 'error', 'session_expired'); end if;
  if p_preferred_date is not null and p_preferred_date < (now() at time zone 'Asia/Kolkata')::date then
    return jsonb_build_object('ok', false, 'error', 'past_date');
  end if;
  select count(*) into v_today from appointments
   where patient_id = v_pid and created_at > now() - interval '1 day';
  if v_today >= 3 then return jsonb_build_object('ok', false, 'error', 'too_many'); end if;

  select * into v_patient from patients where id = v_pid;
  insert into appointments (tenant_id, patient_id, name, phone, email, service, message,
                            preferred_date, preferred_time, source, status)
  values (v_tid, v_pid, v_patient.name, v_patient.phone, v_patient.email,
          nullif(left(trim(coalesce(p_service, '')), 200), ''),
          'Booked from Patient Dashboard (' || v_patient.patient_code || ')'
            || case when nullif(trim(coalesce(p_message, '')), '') is not null
                    then E'\n' || left(trim(p_message), 1000) else '' end,
          p_preferred_date, nullif(left(trim(coalesce(p_preferred_time, '')), 40), ''), 'portal', 'pending')
  returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

-- UPI link for the patient's own unpaid bill. The UPI ID lives in tenant_secrets.
create or replace function patient_portal_payment_link(p_token uuid, p_invoice_id uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_tid uuid;
  v_pid uuid;
  v_sec tenant_secrets%rowtype;
  v_inv patient_invoices%rowtype;
  v_code text;
  v_due numeric;
  v_note text;
begin
  select tenant_id, patient_id into v_tid, v_pid from portal_session(p_token);
  if v_pid is null then return jsonb_build_object('ok', false, 'error', 'session_expired'); end if;
  select * into v_sec from tenant_secrets where tenant_id = v_tid;
  if v_sec.upi_id is null then return jsonb_build_object('ok', false, 'error', 'no_upi'); end if;

  select * into v_inv from patient_invoices where id = p_invoice_id and patient_id = v_pid;
  if v_inv.id is null then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  v_due := round(greatest(coalesce(v_inv.total_amount, 0) - coalesce(v_inv.paid_amount, 0), 0), 2);
  if v_due <= 0 then return jsonb_build_object('ok', false, 'error', 'already_paid'); end if;

  select patient_code into v_code from patients where id = v_pid;
  v_note := left(regexp_replace('Bill ' || coalesce(v_inv.invoice_number, '') || ' ' || coalesce(v_code, ''),
                                '[^A-Za-z0-9 -]', '', 'g'), 50);
  return jsonb_build_object(
    'ok', true, 'amount', v_due, 'invoice_number', v_inv.invoice_number,
    'upi_url', 'upi://pay?pa=' || v_sec.upi_id
      || '&pn=' || replace(coalesce(v_sec.upi_payee, ''), ' ', '%20')
      || '&am=' || to_char(v_due, 'FM9999999990.00') || '&cu=INR'
      || '&tn=' || replace(trim(v_note), ' ', '%20'));
end;
$$;

-- Lock functions down, then grant only what each role needs
revoke all on function public_book_appointment(text, text, text, text, text, text, date, text) from public;
revoke all on function patient_portal_login(text, text, text) from public;
revoke all on function patient_portal_logout(uuid) from public;
revoke all on function patient_portal_data(uuid) from public;
revoke all on function patient_portal_book_appointment(uuid, text, text, date, text) from public;
revoke all on function patient_portal_payment_link(uuid, uuid) from public;
grant execute on function public_book_appointment(text, text, text, text, text, text, date, text) to anon, authenticated;
grant execute on function patient_portal_login(text, text, text) to anon, authenticated;
grant execute on function patient_portal_logout(uuid) to anon, authenticated;
grant execute on function patient_portal_data(uuid) to anon, authenticated;
grant execute on function patient_portal_book_appointment(uuid, text, text, date, text) to anon, authenticated;
grant execute on function patient_portal_payment_link(uuid, uuid) to anon, authenticated;

-- ─────────────────────────────────────────────────────────────
-- 13) STORAGE  — every object path starts with "<tenant_id>/"
--   patient-documents (private): <tenant_id>/<patient_id>/<file>
--   gallery-images   (public):   <tenant_id>/gallery/..., <tenant_id>/testimonials/...
--   blog-images      (public):   <tenant_id>/covers/...,  <tenant_id>/content/...
--   clinic-assets    (public):   <tenant_id>/logo-...
-- ─────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public) values
  ('patient-documents', 'patient-documents', false),
  ('gallery-images', 'gallery-images', true),
  ('blog-images', 'blog-images', true),
  ('clinic-assets', 'clinic-assets', true)
on conflict (id) do nothing;

drop policy if exists "Tenant admins manage own files" on storage.objects;
create policy "Tenant admins manage own files" on storage.objects for all to authenticated
  using (bucket_id in ('patient-documents', 'gallery-images', 'blog-images', 'clinic-assets')
         and split_part(name, '/', 1) = current_tenant_id()::text)
  with check (bucket_id in ('patient-documents', 'gallery-images', 'blog-images', 'clinic-assets')
              and split_part(name, '/', 1) = current_tenant_id()::text);

-- A logged-in portal patient may open only files in their own folder.
-- The portal sends its session token in the 'x-portal-token' header.
create or replace function portal_can_read_object(p_name text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
  v_token uuid;
  v_tid uuid;
  v_pid uuid;
begin
  begin
    v_token := (current_setting('request.headers', true)::json ->> 'x-portal-token')::uuid;
  exception when others then return false;
  end;
  if v_token is null then return false; end if;
  select tenant_id, patient_id into v_tid, v_pid from patient_portal_sessions
   where token = v_token and expires_at > now();
  if v_pid is null then return false; end if;
  return split_part(p_name, '/', 1) = v_tid::text and split_part(p_name, '/', 2) = v_pid::text;
end;
$$;
grant execute on function portal_can_read_object(text) to anon, authenticated;

drop policy if exists "Portal patients read own documents" on storage.objects;
create policy "Portal patients read own documents" on storage.objects for select to anon
  using (bucket_id = 'patient-documents' and portal_can_read_object(name));

-- ─────────────────────────────────────────────────────────────
-- 14) REALTIME (new-appointment toasts, follow-up bell)
-- Realtime applies the same RLS, so each clinic only hears its own rows.
-- ─────────────────────────────────────────────────────────────
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    begin alter publication supabase_realtime add table appointments; exception when duplicate_object then null; end;
    begin alter publication supabase_realtime add table patient_consultations; exception when duplicate_object then null; end;
  end if;
end $$;

-- ─────────────────────────────────────────────────────────────
-- 15) ONBOARDING A CLINIC (run in SQL Editor as the project owner)
--
--   1. Authentication → Users → "Add user" (email + password) for the clinic's admin.
--   2. select create_tenant('srk-city', 'SRK City Hospital & Research Center', 'SRK', 'hospital', 'admin@example.com');
--   More admins later:  select add_tenant_member('srk-city', 'staff@example.com', 'staff');
-- ─────────────────────────────────────────────────────────────
create or replace function create_tenant(
  p_slug text, p_name text, p_code_prefix text, p_kind text default 'hospital', p_owner_email text default null
) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_tid uuid;
begin
  insert into tenants (slug, name, short_name, code_prefix, kind)
  values (p_slug, p_name, p_name, upper(p_code_prefix), p_kind)
  returning id into v_tid;

  insert into tenant_secrets (tenant_id) values (v_tid);
  insert into admin_notes (tenant_id) values (v_tid);
  insert into popup_settings (tenant_id) values (v_tid);
  insert into gallery_categories (tenant_id, name, slug, sort_order) values
    (v_tid, 'General', 'general', 0), (v_tid, 'Hospital', 'hospital', 1), (v_tid, 'Events', 'events', 2);
  insert into blog_categories (tenant_id, name, slug) values
    (v_tid, 'Health Tips', 'health-tips'), (v_tid, 'News', 'news'), (v_tid, 'Treatments', 'treatments');

  if p_owner_email is not null then
    perform add_tenant_member(p_slug, p_owner_email, 'owner');
  end if;
  return v_tid;
end;
$$;

create or replace function add_tenant_member(p_slug text, p_email text, p_role text default 'admin') returns void
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid;
  v_tid uuid;
begin
  select id into v_tid from tenants where slug = p_slug;
  if v_tid is null then raise exception 'No tenant with slug %', p_slug; end if;
  select id into v_uid from auth.users where lower(email) = lower(p_email);
  if v_uid is null then raise exception 'No auth user with email % (create it in Authentication → Users first)', p_email; end if;
  insert into tenant_members (user_id, tenant_id, role) values (v_uid, v_tid, p_role)
  on conflict (user_id, tenant_id) do update set role = excluded.role;
end;
$$;

revoke all on function create_tenant(text, text, text, text, text) from public, anon, authenticated;
revoke all on function add_tenant_member(text, text, text) from public, anon, authenticated;
