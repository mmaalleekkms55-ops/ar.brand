-- ============ AR Brand: إعداد قاعدة الطلبات (Supabase) ============
-- 1) غيّر كلمة CHANGE_ME_KEY تحت لمفتاح الإدارة اللي هتدخل بيه اللوحة (لو ماغيرتهاش، المفتاح هو CHANGE_ME_KEY)
-- 2) الصق الكود كله في SQL Editor ودوس Run

create table if not exists public.orders (
  id text primary key,
  created_at timestamptz not null default now(),
  status text not null default 'pending',
  payment_status text not null default 'pending',
  payment_method text,
  name text not null,
  phone text not null,
  governorate text,
  area text,
  address text not null,
  items jsonb not null,
  subtotal numeric default 0,
  discount numeric default 0,
  shipping numeric default 0,
  total numeric default 0
);
alter table public.orders enable row level security;   -- مفيش policies = محدش يقرا الجدول مباشرة

create table if not exists public.admin_settings (k text primary key, v text not null);
alter table public.admin_settings enable row level security;
insert into public.admin_settings (k, v) values ('admin_key', 'CHANGE_ME_KEY')
  on conflict (k) do update set v = excluded.v;

-- العميل يبعت طلب
create or replace function public.create_order(p jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_name text := left(btrim(coalesce(p->>'name', '')), 100);
  v_phone text := coalesce(p->>'phone', '');
  v_addr text := left(btrim(coalesce(p->>'address', '')), 300);
  v_id text;
  v_recent int;
begin
  if length(p::text) > 20000 then raise exception 'too_large'; end if;
  if char_length(v_name) < 3 then raise exception 'invalid_name'; end if;
  if v_phone !~ '^01[0125][0-9]{8}$' then raise exception 'invalid_phone'; end if;
  if char_length(v_addr) < 8 then raise exception 'invalid_address'; end if;
  if jsonb_typeof(p->'items') is distinct from 'array'
     or jsonb_array_length(p->'items') not between 1 and 20 then raise exception 'invalid_items'; end if;
  select count(*) into v_recent from orders where phone = v_phone and created_at > now() - interval '10 minutes';
  if v_recent >= 3 then raise exception 'too_many_requests'; end if;
  loop
    v_id := 'AR-' || to_char(now() at time zone 'Africa/Cairo', 'YYMMDD') || '-' || lpad((1000 + floor(random() * 9000))::int::text, 4, '0');
    exit when not exists (select 1 from orders where id = v_id);
  end loop;
  insert into orders (id, payment_method, name, phone, governorate, area, address, items, subtotal, discount, shipping, total)
  values (v_id, left(coalesce(p->>'payment', ''), 40), v_name, v_phone,
          left(coalesce(p->>'governorate', ''), 60), left(coalesce(p->>'area', ''), 200), v_addr, p->'items',
          coalesce((p->>'subtotal')::numeric, 0), coalesce((p->>'discount')::numeric, 0),
          coalesce((p->>'shipping')::numeric, 0), coalesce((p->>'total')::numeric, 0));
  return jsonb_build_object('id', v_id);
end $$;

-- فحص مفتاح الإدارة (داخلي)
create or replace function public.admin_check(key_in text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if key_in is null or not exists (select 1 from admin_settings s where s.k = 'admin_key' and s.v = key_in) then
    perform pg_sleep(1);
    raise exception 'unauthorized';
  end if;
end $$;
revoke all on function public.admin_check(text) from public, anon, authenticated;

-- الأدمن يشوف الطلبات
create or replace function public.admin_list_orders(key_in text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  perform admin_check(key_in);
  return coalesce((select jsonb_agg(to_jsonb(o) order by o.created_at desc) from orders o), '[]'::jsonb);
end $$;

-- الأدمن يغيّر حالة الطلب أو الدفع
create or replace function public.admin_set_status(key_in text, order_id text, new_status text default null, new_payment text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  perform admin_check(key_in);
  if new_status is not null and new_status not in ('pending', 'confirmed', 'delivered', 'cancelled') then raise exception 'invalid_status'; end if;
  if new_payment is not null and new_payment not in ('pending', 'paid', 'failed') then raise exception 'invalid_status'; end if;
  update orders set status = coalesce(new_status, status), payment_status = coalesce(new_payment, payment_status) where id = order_id;
  if not found then raise exception 'not_found'; end if;
  return jsonb_build_object('ok', true);
end $$;

-- صلاحيات التشغيل من الموقع + تحديث واجهة Supabase
grant execute on function public.create_order(jsonb) to anon, authenticated;
grant execute on function public.admin_list_orders(text) to anon, authenticated;
grant execute on function public.admin_set_status(text, text, text, text) to anon, authenticated;
notify pgrst, 'reload schema';