-- Online consultation fee: the website and patient dashboard show a UPI QR for the
-- clinic's UPI ID (Admin → Clinic Settings → UPI payments). A UPI QR reveals the
-- UPI ID anyway, so this returns only the ID and payee name, never other secrets.
create or replace function public_upi_details(p_tenant_slug text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  v_sec tenant_secrets%rowtype;
begin
  select s.* into v_sec from tenant_secrets s
    join tenants t on t.id = s.tenant_id
   where t.slug = p_tenant_slug and t.active;
  if v_sec.upi_id is null then return jsonb_build_object('ok', false, 'error', 'no_upi'); end if;
  return jsonb_build_object('ok', true, 'upi_id', v_sec.upi_id, 'upi_payee', v_sec.upi_payee);
end;
$$;

revoke all on function public_upi_details(text) from public;
grant execute on function public_upi_details(text) to anon, authenticated;
