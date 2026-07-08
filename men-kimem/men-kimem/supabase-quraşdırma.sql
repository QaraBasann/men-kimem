-- Bu SQL-i Supabase layihəndə "SQL Editor" bölməsində işə sal (bir dəfə, layihə yaradılanda)

create table if not exists neticeler (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  yaranma_tarixi timestamp with time zone default now(),
  suhbet jsonb,
  netice jsonb
);

alter table neticeler enable row level security;

create policy "İstifadəçi öz nəticələrini görə bilər"
  on neticeler for select
  using (auth.uid() = user_id);

create policy "İstifadəçi öz nəticəsini əlavə edə bilər"
  on neticeler for insert
  with check (auth.uid() = user_id);
