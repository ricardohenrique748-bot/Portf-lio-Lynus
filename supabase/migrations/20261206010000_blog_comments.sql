-- Comentários do blog da Lynus Tech.
-- Cole este arquivo inteiro no Supabase > SQL Editor e rode uma vez.
-- Para esconder um comentário: no Table Editor, marque hidden = true
-- (ou: update public.blog_comments set hidden = true where id = '<uuid>';).
-- A linha some na hora. O e-mail nunca é lido pelo site: o anon não tem
-- permissão de select na tabela, só na view sem a coluna email.

create table if not exists public.blog_comments (
  id         uuid primary key default gen_random_uuid(),
  post_slug  text not null check (char_length(post_slug) between 1 and 160),
  name       text not null check (char_length(name) between 2 and 60),
  email      text null check (email is null or (char_length(email) between 3 and 200 and position('@' in email) > 1)),
  body       text not null check (char_length(body) between 2 and 2000),
  created_at timestamptz not null default now(),
  hidden     boolean not null default false
);

comment on table public.blog_comments is
  'Comentários do blog lynustech.com.br. hidden = true tira o comentário do ar. O e-mail fica só para o dono, no editor da tabela.';

create index if not exists blog_comments_post_created_idx
  on public.blog_comments (post_slug, created_at desc);

alter table public.blog_comments enable row level security;

-- Leitura pública: só comentários visíveis, sem e-mail e sem a coluna hidden.
-- security_invoker = false: a view roda como dono da tabela e não devolve
-- a coluna email. O papel anon não recebe select na tabela base.
create or replace view public.blog_comments_public
with (security_invoker = false) as
select id, post_slug, name, body, created_at
from public.blog_comments
where hidden = false;

comment on view public.blog_comments_public is
  'Comentários visíveis do blog, sem e-mail. É o que o site lê.';

revoke all on public.blog_comments from anon, authenticated;
revoke all on public.blog_comments_public from anon, authenticated;

grant insert (post_slug, name, email, body) on public.blog_comments to anon;
grant select on public.blog_comments_public to anon;

drop policy if exists "site: visitante comenta" on public.blog_comments;
create policy "site: visitante comenta"
  on public.blog_comments
  for insert
  to anon
  with check (
    hidden = false
    and char_length(post_slug) between 1 and 160
    and char_length(btrim(name)) between 2 and 60
    and char_length(name) between 2 and 60
    and char_length(btrim(body)) between 2 and 2000
    and char_length(body) between 2 and 2000
    and (email is null or (char_length(email) between 3 and 200 and position('@' in email) > 1))
  );
