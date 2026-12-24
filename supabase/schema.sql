-- ============================================================================
-- Schema Supabase — Casamento Helena e Jonathas (À sombra da figueira)
-- Execute este script no SQL Editor do seu projeto Supabase.
-- Depois, crie o login da Helena/Jonathas em: Authentication > Users > Add user
-- ============================================================================

-- 1. Tabela de Confirmações de Presença (RSVP) + Valor do Presente por Convidado
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  attending text not null check (attending in ('yes', 'no')),
  adults integer not null default 1,
  children integer not null default 0,
  companion_names text default '',
  phone text default '',
  email text default '',
  dietary text default 'Nenhuma restrição',
  message text default '',
  gift_amount numeric(10, 2) default 0,
  gift_confirmed boolean not null default false,
  gift_note text default '',
  created_at timestamptz not null default now()
);

-- 2. Tabela do Mural de Carinho (Recados públicos)
create table if not exists public.guestbook (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  relation text default 'Convidado(a)',
  message text not null,
  created_at timestamptz not null default now()
);

-- 3. Configurações do Casamento (Chave Pix cadastrada pelos noivos)
create table if not exists public.wedding_settings (
  id integer primary key default 1 check (id = 1),
  pix_key_type text not null default 'email' check (pix_key_type in ('cpf', 'cnpj', 'email', 'phone', 'evp')),
  pix_key text not null default '',
  merchant_name text not null default 'HELENA E JONATHAS',
  merchant_city text not null default 'PORTO ALEGRE',
  txid text not null default 'CASAMENTOHEJ',
  whatsapp text default '',
  updated_at timestamptz not null default now()
);

insert into public.wedding_settings (id)
values (1)
on conflict (id) do nothing;

-- ============================================================================
-- Segurança: Row Level Security (RLS)
-- ============================================================================
alter table public.rsvps enable row level security;
alter table public.guestbook enable row level security;
alter table public.wedding_settings enable row level security;

-- RSVPS: qualquer convidado pode enviar confirmação; somente noivos logados podem ler/editar/excluir
drop policy if exists "Convidados podem enviar RSVP" on public.rsvps;
create policy "Convidados podem enviar RSVP"
  on public.rsvps for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Noivos autenticados podem ler RSVPs" on public.rsvps;
create policy "Noivos autenticados podem ler RSVPs"
  on public.rsvps for select
  to authenticated
  using (true);

drop policy if exists "Noivos autenticados podem atualizar RSVPs e presentes" on public.rsvps;
create policy "Noivos autenticados podem atualizar RSVPs e presentes"
  on public.rsvps for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Noivos autenticados podem excluir RSVPs" on public.rsvps;
create policy "Noivos autenticados podem excluir RSVPs"
  on public.rsvps for delete
  to authenticated
  using (true);

-- GUESTBOOK: público pode ler e publicar; somente noivos autenticados podem excluir
drop policy if exists "Todos podem ler o Mural de Carinho" on public.guestbook;
create policy "Todos podem ler o Mural de Carinho"
  on public.guestbook for select
  to anon, authenticated
  using (true);

drop policy if exists "Todos podem enviar recados no Mural" on public.guestbook;
create policy "Todos podem enviar recados no Mural"
  on public.guestbook for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Noivos autenticados podem moderar Mural" on public.guestbook;
create policy "Noivos autenticados podem moderar Mural"
  on public.guestbook for delete
  to authenticated
  using (true);

-- WEDDING_SETTINGS: todos leem a chave Pix para gerar o QR Code; somente noivos autenticados editam
drop policy if exists "Todos podem ler configuracoes Pix" on public.wedding_settings;
create policy "Todos podem ler configuracoes Pix"
  on public.wedding_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Noivos autenticados podem inserir configuracoes Pix" on public.wedding_settings;
create policy "Noivos autenticados podem inserir configuracoes Pix"
  on public.wedding_settings for insert
  to authenticated
  with check (true);

drop policy if exists "Noivos autenticados podem atualizar configuracoes Pix" on public.wedding_settings;
create policy "Noivos autenticados podem atualizar configuracoes Pix"
  on public.wedding_settings for update
  to authenticated
  using (true)
  with check (true);
