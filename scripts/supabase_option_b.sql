-- =====================================================================
-- EL TREN DEL CIVIL · OPCIÓN B: PERFILES PUROS (USUARIO + CONTRASEÑA)
-- Sin emails falsos · Hash bcrypt real (pgcrypto) · Sesiones por token
-- Ejecutar una sola vez en Supabase -> SQL Editor -> Run
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.app_users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  display_name text not null,
  password_hash text not null,
  state jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_sessions (
  token text primary key,
  user_id uuid not null references public.app_users(id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '90 days')
);

-- Bloqueo total de acceso directo vía REST (solo accesibles mediante las RPC SECURITY DEFINER)
alter table public.app_users enable row level security;
alter table public.app_sessions enable row level security;

-- 1) Registro de nuevo usuario
create or replace function public.app_register(p_username text, p_password text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_display text := trim(coalesce(p_username, ''));
  v_clean text := lower(regexp_replace(v_display, '\s+', '', 'g'));
  v_user public.app_users%rowtype;
  v_token text;
begin
  if length(v_clean) < 2 or length(v_clean) > 32 then
    raise exception 'USERNAME_INVALID';
  end if;
  if coalesce(length(p_password), 0) < 6 then
    raise exception 'PASSWORD_TOO_SHORT';
  end if;
  if exists (select 1 from public.app_users where username = v_clean) then
    raise exception 'USERNAME_TAKEN';
  end if;

  insert into public.app_users (username, display_name, password_hash)
  values (v_clean, v_display, crypt(p_password, gen_salt('bf')))
  returning * into v_user;

  v_token := encode(gen_random_bytes(32), 'hex');
  insert into public.app_sessions (token, user_id) values (v_token, v_user.id);

  return jsonb_build_object(
    'token', v_token,
    'user_id', v_user.id,
    'username', v_user.username,
    'display_name', v_user.display_name,
    'state', v_user.state
  );
end;
$$;

-- 2) Inicio de sesión
create or replace function public.app_login(p_username text, p_password text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean text := lower(regexp_replace(trim(coalesce(p_username, '')), '\s+', '', 'g'));
  v_user public.app_users%rowtype;
  v_token text;
begin
  select * into v_user from public.app_users where username = v_clean;
  if not found or v_user.password_hash <> crypt(coalesce(p_password, ''), v_user.password_hash) then
    raise exception 'INVALID_CREDENTIALS';
  end if;

  v_token := encode(gen_random_bytes(32), 'hex');
  insert into public.app_sessions (token, user_id) values (v_token, v_user.id);

  return jsonb_build_object(
    'token', v_token,
    'user_id', v_user.id,
    'username', v_user.username,
    'display_name', v_user.display_name,
    'state', v_user.state
  );
end;
$$;

-- 3) Restaurar sesión y leer progreso
create or replace function public.app_get_me(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_user public.app_users%rowtype;
begin
  select u.* into v_user
  from public.app_sessions s
  join public.app_users u on u.id = s.user_id
  where s.token = p_token and s.expires_at > now();

  if not found then
    return null;
  end if;

  return jsonb_build_object(
    'user_id', v_user.id,
    'username', v_user.username,
    'display_name', v_user.display_name,
    'state', v_user.state
  );
end;
$$;

-- 4) Guardar estado de la partida
create or replace function public.app_save_state(p_token text, p_state jsonb)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_uid uuid;
begin
  select user_id into v_uid
  from public.app_sessions
  where token = p_token and expires_at > now();

  if not found then
    return false;
  end if;

  update public.app_users
  set state = coalesce(p_state, '{}'::jsonb), updated_at = now()
  where id = v_uid;

  return true;
end;
$$;

-- 5) Cerrar sesión
create or replace function public.app_logout(p_token text)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  delete from public.app_sessions where token = p_token;
  return true;
end;
$$;

grant execute on function public.app_register(text, text) to anon, authenticated;
grant execute on function public.app_login(text, text) to anon, authenticated;
grant execute on function public.app_get_me(text) to anon, authenticated;
grant execute on function public.app_save_state(text, jsonb) to anon, authenticated;
grant execute on function public.app_logout(text) to anon, authenticated;
