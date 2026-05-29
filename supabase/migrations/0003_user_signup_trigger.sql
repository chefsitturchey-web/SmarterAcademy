-- =====================================================================
-- ACADEMIA SMARTER · Trigger de creación automática de perfil
-- =====================================================================
-- Cuando se inserta una fila en auth.users, este trigger crea la fila
-- correspondiente en public.usuarios. Lee los campos opcionales desde
-- raw_user_meta_data (lo que pasa el CMS via auth.admin.createUser).
--
-- Beneficios:
--  · Elimina el bug "pantalla blanca → vuelve al login" cuando se crea
--    un usuario manualmente desde Supabase Authentication sin la fila
--    en public.usuarios.
--  · El CMS de usuarios ya no necesita hacer un segundo INSERT ni
--    manejar rollback: con pasar metadata al auth.admin.createUser
--    basta.
--  · Cualquier signup futuro (p.ej. si en algún momento se habilita
--    registro público) obtiene perfil con rol seguro por defecto.
--
-- Defaults aplicados si no viene metadata:
--  · role      → 'alumno_virtual' (lo más restrictivo razonable)
--  · nombres   → parte local del email (todo antes de @)
--  · apellidos → ''
--  · activo    → true
-- =====================================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role public.user_role;
  v_nombres text;
  v_apellidos text;
  v_grado text;
  v_telefono text;
  v_meta_role text;
begin
  v_meta_role := new.raw_user_meta_data->>'role';

  -- Validar el rol contra el enum. Si viene algo raro, defaultear a
  -- alumno_virtual para no fallar el insert de auth.users.
  if v_meta_role in (
    'alumno_virtual', 'alumno_presencial', 'docente', 'coordinador', 'admin'
  ) then
    v_role := v_meta_role::public.user_role;
  else
    v_role := 'alumno_virtual'::public.user_role;
  end if;

  v_nombres := coalesce(
    nullif(new.raw_user_meta_data->>'nombres', ''),
    split_part(new.email, '@', 1)
  );
  v_apellidos := coalesce(new.raw_user_meta_data->>'apellidos', '');
  v_grado     := nullif(new.raw_user_meta_data->>'grado', '');
  v_telefono  := nullif(new.raw_user_meta_data->>'telefono', '');

  insert into public.usuarios (
    id, email, nombres, apellidos, role, grado, telefono, activo
  ) values (
    new.id, new.email, v_nombres, v_apellidos, v_role, v_grado, v_telefono, true
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

-- Recrear el trigger (idempotente si se vuelve a correr la migration).
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute procedure public.handle_new_user();
