// tenantClient.js
// The database is shared by several clinics (multi-tenant): every table has a
// tenant_id column. This service runs for ONE clinic (TENANT_ID) with the
// service_role key, which skips row level security, so this wrapper adds the
// clinic filter to every query instead:
//   select / update / delete  -> .eq('tenant_id', TENANT_ID)
//   insert / upsert           -> tenant_id is set on every row
// index.js and supabaseAuthState.js use it exactly like a normal Supabase
// client, so the rest of their code is the same as dr-suresh's notifier.

function tenantClient(supabase, tenantId) {
  const withTenant = (rows) =>
    Array.isArray(rows) ? rows.map((r) => ({ ...r, tenant_id: tenantId })) : { ...rows, tenant_id: tenantId }

  return {
    auth: supabase.auth,
    from(table) {
      const base = () => supabase.from(table)
      return {
        select: (...args) => base().select(...args).eq('tenant_id', tenantId),
        update: (...args) => base().update(...args).eq('tenant_id', tenantId),
        delete: (...args) => base().delete(...args).eq('tenant_id', tenantId),
        insert: (rows, ...rest) => base().insert(withTenant(rows), ...rest),
        upsert: (rows, ...rest) => base().upsert(withTenant(rows), ...rest),
      }
    },
  }
}

module.exports = { tenantClient }
