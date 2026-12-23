-- VAULT Games: قاعدة بيانات Supabase (PostgreSQL)
-- شغّله مرة واحدة في مشروع Supabase جديد: SQL Editor
begin;

create type order_status as enum ('pending','paid','completed','cancelled','refunded');
create type product_kind as enum ('topup','gift_card');

-- الجداول
create table profiles (
  id         uuid primary key references auth.users on delete cascade,
  full_name  text,
  is_admin   boolean not null default false,
  created_at timestamptz not null default now()
);

create table products (
  id         bigint generated always as identity primary key,
  slug       text not null unique,        -- مثل pubg-mobile (نفس قيمة ?game=)
  name       text not null,
  kind       product_kind not null,
  image_url  text,
  is_active  boolean not null default true,
  sort_order int not null default 0
);

create table packages (
  id         bigint generated always as identity primary key,
  product_id bigint not null references products,
  label      text not null,               -- مثل 60 UC
  price      numeric(12,2) not null check (price > 0),
  currency   char(3) not null default 'USD',
  is_active  boolean not null default true,
  unique (product_id, label)
);

create table orders (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references profiles,
  package_id bigint not null references packages,
  quantity   int not null check (quantity between 1 and 10),
  unit_price numeric(12,2) not null,
  currency   char(3) not null,
  total      numeric(12,2) generated always as (unit_price * quantity) stored,
  player_id  text,
  status     order_status not null default 'pending',
  created_at timestamptz not null default now()
);
create index on orders (user_id, created_at desc);
create index on orders (status);

create table payments (
  id           bigint generated always as identity primary key,
  order_id     uuid not null references orders,
  provider     text not null,
  provider_ref text not null,
  amount       numeric(12,2) not null,
  status       text not null,
  created_at   timestamptz not null default now(),
  unique (provider, provider_ref)          -- يمنع احتساب الدفعة مرتين
);

create table codes (
  id         bigint generated always as identity primary key,
  package_id bigint not null references packages,
  code       text not null unique,
  order_id   uuid references orders,
  sold_at    timestamptz
);
create index on codes (package_id) where order_id is null;

create table order_events (
  id         bigint generated always as identity primary key,
  order_id   uuid not null references orders,
  status     order_status not null,
  changed_by uuid,
  created_at timestamptz not null default now()
);

create table settings (
  key   text primary key,
  value text not null
);

-- الدوال
create function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and is_admin);
$$;

create function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
for each row execute function handle_new_user();

create function log_order_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' or new.status is distinct from old.status then
    insert into order_events (order_id, status, changed_by)
    values (new.id, new.status, auth.uid());
  end if;
  return new;
end $$;
create trigger orders_log after insert or update on orders
for each row execute function log_order_status();

-- إنشاء الطلب: السعر يُقرأ من القاعدة وليس من المتصفح
create function create_order(p_package bigint, p_quantity int, p_player text default null)
returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_price numeric; v_currency char(3); v_kind product_kind; v_id uuid;
begin
  if auth.uid() is null then raise exception 'login required'; end if;

  select pk.price, pk.currency, pr.kind into v_price, v_currency, v_kind
  from packages pk join products pr on pr.id = pk.product_id
  where pk.id = p_package and pk.is_active and pr.is_active;
  if not found then raise exception 'package not available'; end if;

  if v_kind = 'topup' and coalesce(trim(p_player), '') = '' then
    raise exception 'player id required';
  end if;

  insert into orders (user_id, package_id, quantity, unit_price, currency, player_id)
  values (auth.uid(), p_package, p_quantity, v_price, v_currency, p_player)
  returning id into v_id;
  return v_id;
end $$;

-- تسليم أكواد البطاقات لطلب مدفوع
create function deliver_codes(p_order uuid) returns void
language plpgsql security definer set search_path = public as $$
declare
  o orders; n int;
begin
  if not (is_admin() or coalesce(auth.role(), '') = 'service_role') then
    raise exception 'not allowed';
  end if;

  select * into o from orders where id = p_order for update;
  if not found or o.status <> 'paid' then raise exception 'order is not paid'; end if;

  update codes set order_id = o.id, sold_at = now()
  where id in (
    select id from codes
    where package_id = o.package_id and order_id is null
    order by id limit o.quantity
    for update skip locked
  );
  get diagnostics n = row_count;
  if n < o.quantity then raise exception 'not enough codes in stock'; end if;

  update orders set status = 'completed' where id = o.id;
end $$;

-- الزبون يرى أكواده فقط بعد اكتمال طلبه
create function my_order_codes(p_order uuid) returns setof text
language sql stable security definer set search_path = public as $$
  select c.code from codes c join orders o on o.id = c.order_id
  where o.id = p_order and o.user_id = auth.uid() and o.status = 'completed';
$$;

-- الحماية (RLS)
alter table profiles     enable row level security;
alter table products     enable row level security;
alter table packages     enable row level security;
alter table orders       enable row level security;
alter table payments     enable row level security;
alter table codes        enable row level security;
alter table order_events enable row level security;
alter table settings     enable row level security;

create policy read_own on profiles for select to authenticated using (id = auth.uid() or is_admin());

create policy public_read on products for select to anon, authenticated using (is_active);
create policy public_read on packages for select to anon, authenticated using (is_active);
create policy public_read on settings for select to anon, authenticated using (true);  -- لا تضع أسراراً هنا

create policy admin_all on products for all to authenticated using (is_admin()) with check (is_admin());
create policy admin_all on packages for all to authenticated using (is_admin()) with check (is_admin());
create policy admin_all on settings for all to authenticated using (is_admin()) with check (is_admin());
create policy admin_all on codes    for all to authenticated using (is_admin()) with check (is_admin());

create policy read_own on orders for select to authenticated using (user_id = auth.uid() or is_admin());
create policy admin_update on orders for update to authenticated using (is_admin()) with check (is_admin());
create policy admin_read on payments for select to authenticated using (is_admin());
create policy admin_read on order_events for select to authenticated using (is_admin());

-- الصلاحيات
revoke all on all tables in schema public from anon, authenticated;
grant select on products, packages, settings to anon, authenticated;
grant insert, update, delete on products, packages, settings to authenticated;
grant select, insert, update, delete on codes to authenticated;
grant select on profiles, orders, payments, order_events to authenticated;
grant update (status) on orders to authenticated;
grant all on all tables in schema public to service_role;

revoke execute on function create_order, deliver_codes, my_order_codes from public, anon;
grant execute on function create_order, deliver_codes, my_order_codes to authenticated;
grant execute on function deliver_codes to service_role;

insert into settings values ('site_name', 'VAULT Games'), ('support_email', 'change-me@example.com');

commit;