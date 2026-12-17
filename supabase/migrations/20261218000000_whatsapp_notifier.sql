-- ════════════════════════════════════════════════════════════════════
-- WhatsApp notifier tables (whatsapp-notifier/), one set of rows per clinic
--
-- The same tables as dr-suresh's notifier (sql/whatsapp_*.sql, festivals,
-- monthly_promo), with a tenant_id column so every clinic in this database
-- keeps its own WhatsApp session, logs, festivals and promo text.
-- Only the notifier reads and writes them, with the service_role key; RLS
-- is on with no policies, so the website and admin logins get nothing.
-- Safe to run more than once.
-- ════════════════════════════════════════════════════════════════════

-- The linked WhatsApp session (Baileys keys) and the saved WhatsApp Web version
create table if not exists whatsapp_auth (
  tenant_id uuid not null references tenants(id) on delete cascade,
  key text not null,
  value jsonb,
  updated_at timestamptz default now(),
  primary key (tenant_id, key)
);
create index if not exists whatsapp_auth_updated_idx on whatsapp_auth (tenant_id, updated_at);

-- Every send attempt (sent / failed / skipped), shown in the admin panel's "View Log"
create table if not exists whatsapp_message_log (
  id bigserial primary key,
  tenant_id uuid not null references tenants(id) on delete cascade,
  created_at timestamptz default now(),
  recipient_number text,
  recipient_name text,
  message_type text,
  status text not null,  -- 'sent' | 'failed' | 'skipped'
  reason text
);
create index if not exists whatsapp_message_log_created_at_idx
  on whatsapp_message_log (tenant_id, created_at desc);

-- "Already sent today" records, so a check that runs twice never sends twice
create table if not exists whatsapp_notification_log (
  id bigserial primary key,
  tenant_id uuid not null references tenants(id) on delete cascade,
  entity_type text not null,        -- 'appointment' | 'patient' | 'phone' | 'job'
  entity_id text not null,
  notification_type text not null,
  sent_date date not null,
  created_at timestamptz default now(),
  unique (tenant_id, entity_type, entity_id, notification_type, sent_date)
);

-- Festival wishes (sent only when ENABLE_BULK_BROADCASTS=true on the notifier)
create table if not exists festivals (
  id bigserial primary key,
  tenant_id uuid not null references tenants(id) on delete cascade,
  name text not null,
  month int not null check (month between 1 and 12),
  day int not null check (day between 1 and 31),
  year int,                        -- NULL = every year; a number = that year only
  message_template text not null,  -- Hindi text is sent as written ({name} = patient's
                                   -- name); otherwise a standard Hindi wish is sent
  active boolean not null default true,
  created_at timestamptz default now()
);
create unique index if not exists festivals_unique_date
  on festivals (tenant_id, name, month, day, coalesce(year, 0));

-- Promo message on the 1st and 15th (also only with ENABLE_BULK_BROADCASTS=true)
create table if not exists monthly_promo (
  tenant_id uuid not null references tenants(id) on delete cascade,
  id int not null default 1 check (id = 1),
  message_template text not null,
  active boolean not null default false,
  updated_at timestamptz default now(),
  primary key (tenant_id, id)
);

alter table whatsapp_auth enable row level security;
alter table whatsapp_message_log enable row level security;
alter table whatsapp_notification_log enable row level security;
alter table festivals enable row level security;
alter table monthly_promo enable row level security;
revoke all on whatsapp_auth, whatsapp_message_log, whatsapp_notification_log, festivals, monthly_promo
  from anon, authenticated;
-- The notifier's key (service_role) reads patients, appointments and
-- consultations too. Projects created with "expose new tables" turned off
-- don't grant it anything, so grant it here.
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

-- Festival dates for every clinic (the same list as dr-suresh's notifier).
-- Lunar festivals change date every year: add next year's rows when due.
insert into festivals (tenant_id, name, month, day, year, message_template)
select t.id, f.name, f.month, f.day, f.year, f.name
  from tenants t
 cross join (values
   ('New Year', 1, 1, null::int), ('Makar Sankranti', 1, 14, null), ('Republic Day', 1, 26, null),
   ('Doctors'' Day', 7, 1, null), ('Independence Day', 8, 15, null), ('Teachers'' Day', 9, 5, null),
   ('Gandhi Jayanti', 10, 2, null), ('Children''s Day', 11, 14, null), ('Christmas', 12, 25, null),
   ('Holi', 3, 22, 2027)
 ) as f(name, month, day, year)
on conflict (tenant_id, name, month, day, coalesce(year, 0)) do nothing;
