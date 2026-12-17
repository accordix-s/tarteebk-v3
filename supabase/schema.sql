-- Tarteebk V3 - شغل ده في Supabase SQL Editor
create table if not exists profiles(id uuid primary key, username text unique not null, full_name text, role text default 'accountant', company_name text, is_owner boolean default false, is_active boolean default true, created_at timestamptz default now());
create table if not exists companies(id uuid primary key default gen_random_uuid(), name text not null, owner_id uuid, created_at timestamptz default now());
create table if not exists bank_accounts(id uuid primary key default gen_random_uuid(), company_id uuid references companies(id), bank_name text, account_number text, iban text);
create table if not exists bank_transactions(id uuid primary key default gen_random_uuid(), company_id uuid, bank_name text, amount numeric, transfer_date date, reference text, invoice_no text, status text default 'review', created_at timestamptz default now());
create table if not exists app_settings(id int primary key default 1, welcome_message text default 'أهلاً بيك في ترتيبك 👋 تحويلاتك النهاردة جاهزة للمطابقة');
insert into app_settings(id) values(1) on conflict do nothing;
