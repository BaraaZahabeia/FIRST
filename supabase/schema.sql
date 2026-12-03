-- FIRST Café Database Schema
-- Supabase Postgres with RLS and RPC functions

-- Enable extensions
create extension if not exists "pgcrypto";

-- Tables

create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  phone text,
  email text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists categories (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique not null,
  description text,
  image_url text,
  is_active boolean default true,
  sort_order integer default 0,
  created_at timestamptz default now()
);

create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  category_id uuid references categories(id) on delete set null,
  name text not null,
  name_ar text not null,
  description text,
  description_ar text,
  price decimal(10,2) not null,
  image_url text,
  is_available boolean default true,
  is_popular boolean default false,
  sizes jsonb default '[]'::jsonb,
  extras jsonb default '[]'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete set null,
  status text not null default 'pending', -- pending, preparing, ready, completed, cancelled
  type text not null default 'pickup', -- pickup, delivery
  subtotal decimal(10,2) not null default 0,
  discount decimal(10,2) not null default 0,
  tax decimal(10,2) not null default 0,
  total decimal(10,2) not null default 0,
  points_earned integer default 0,
  points_used integer default 0,
  delivery_address text,
  delivery_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  product_name text not null,
  product_name_ar text not null,
  quantity integer not null default 1,
  unit_price decimal(10,2) not null,
  total_price decimal(10,2) not null,
  size text,
  extras jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists favorites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  product_id uuid references products(id) on delete cascade,
  created_at timestamptz default now(),
  unique(user_id, product_id)
);

create table if not exists points_transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  order_id uuid references orders(id) on delete set null,
  points integer not null, -- positive for earn, negative for redeem
  type text not null, -- earn, redeem
  description text,
  created_at timestamptz default now()
);

create table if not exists rewards (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  title_ar text not null,
  description text,
  description_ar text,
  points_cost integer not null,
  image_url text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists reward_redemptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  reward_id uuid references rewards(id) on delete cascade,
  code text unique not null,
  used boolean default false,
  used_at timestamptz,
  created_at timestamptz default now()
);

-- RLS Policies

alter table profiles enable row level security;
alter table categories enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table favorites enable row level security;
alter table points_transactions enable row level security;
alter table rewards enable row level security;
alter table reward_redemptions enable row level security;

-- Public read access for categories, products, rewards
create policy "Public can view categories" on categories for select using (true);
create policy "Public can view products" on products for select using (is_active = true);
create policy "Public can view rewards" on rewards for select using (is_active = true);

-- Users can manage their own profiles
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = id);

-- Users can manage their own orders
create policy "Users can view own orders" on orders for select using (auth.uid() = user_id);
create policy "Users can insert own orders" on orders for insert with check (auth.uid() = user_id);
create policy "Users can update own orders" on orders for update using (auth.uid() = user_id);

-- Users can manage their own order items
create policy "Users can view own order items" on order_items for select using (
  exists (select 1 from orders where id = order_items.order_id and user_id = auth.uid())
);
create policy "Users can insert own order items" on order_items for insert with check (
  exists (select 1 from orders where id = order_items.order_id and user_id = auth.uid())
);

-- Users can manage their own favorites
create policy "Users can view own favorites" on favorites for select using (auth.uid() = user_id);
create policy "Users can insert own favorites" on favorites for insert with check (auth.uid() = user_id);
create policy "Users can delete own favorites" on favorites for delete using (auth.uid() = user_id);

-- Users can view their own points and redemptions
create policy "Users can view own points" on points_transactions for select using (auth.uid() = user_id);
create policy "Users can view own redemptions" on reward_redemptions for select using (auth.uid() = user_id);

-- Seed categories
insert into categories (name, name_ar, slug, description, sort_order) values
  ('Hot Coffee', 'قهوة ساخنة', 'hot', 'إسبريسو، كابتشينو، لاتيه والمزيد', 1),
  ('Cold Drinks', 'مشروبات باردة', 'cold', 'قهوة مثلجة، مثلجات، ومشروبات منعشة', 2),
  ('Specialty', 'قهوة مختصة V60', 'specialty', 'قهوة مختصة بالسكب اليدوي وبكارات متخصصة', 3),
  ('Desserts', 'حلويات ومخبوزات', 'desserts', 'تشيز كيك، كرواسون، وحلويات طازجة', 4)
on conflict (slug) do nothing;

-- Seed rewards
insert into rewards (title, title_ar, description, description_ar, points_cost) values
  ('Free Coffee', 'قهوة مجانية', 'Get any medium coffee for free', 'احصل على أي قهوة بحجم متوسط مجاناً', 50),
  ('Free Dessert', 'كعكة مجانية', 'Get a cheesecake or croissant for free', 'احصل على تشيز كيك أو كرواسون مجاناً', 80),
  ('Free Large Drink', 'مشروب كبير مجاني', 'Get any large drink of your choice', 'احصل على أي مشروب كبير من اختيارك', 120)
on conflict do nothing;
