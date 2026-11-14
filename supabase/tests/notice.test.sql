begin;
create extension if not exists pgtap with schema extensions;
select plan(9);

insert into auth.users (id, email) values
  ('33333333-3333-3333-3333-333333333333', 'admin-aviso@teste.local');
insert into public.admin_users (user_id) values ('33333333-3333-3333-3333-333333333333');
delete from public.site_content where key = 'notice';

-- visitante não cria aviso
set local role anon;
select throws_ok($$insert into public.site_content (key, value) values ('notice',
  '{"enabled": true, "message": "x", "startsOn": null, "endsOn": null}')$$,
  '42501', null, 'visitante não cria aviso');

-- administrador
reset role;
set local role authenticated;
set local request.jwt.claims to '{"sub": "33333333-3333-3333-3333-333333333333", "role": "authenticated"}';

select lives_ok($$insert into public.site_content (key, value) values ('notice',
  '{"enabled": true, "message": "Consultório fechado de 20/12 a 05/01.", "startsOn": "2026-12-20", "endsOn": "2027-01-05"}')$$,
  'administrador cria aviso válido');
select is((select value ->> 'message' from public.site_content where key = 'notice'),
  'Consultório fechado de 20/12 a 05/01.', 'aviso gravado');
select lives_ok($$update public.site_content set value =
  '{"enabled": false, "message": "", "startsOn": null, "endsOn": null}' where key = 'notice'$$,
  'aviso desligado pode ficar sem texto');
select throws_ok($$update public.site_content set value =
  '{"enabled": true, "message": "  ", "startsOn": null, "endsOn": null}' where key = 'notice'$$,
  '23514', null, 'aviso ligado exige texto');
select throws_ok($$update public.site_content set value =
  '{"enabled": true, "message": "x", "startsOn": "2026-02-30", "endsOn": null}' where key = 'notice'$$,
  '23514', null, 'data inexistente é recusada');
select throws_ok($$update public.site_content set value =
  '{"enabled": true, "message": "x", "startsOn": "2026-12-20", "endsOn": "2026-12-19"}' where key = 'notice'$$,
  '23514', null, 'fim antes do início é recusado');
select throws_ok($$update public.site_content set value =
  '{"enabled": true, "message": "x", "startsOn": null, "endsOn": null, "link": "x"}' where key = 'notice'$$,
  '23514', null, 'campo desconhecido é recusado');
select throws_ok($$update public.site_content set value = jsonb_set(value, '{message}', to_jsonb(repeat('x', 281))) where key = 'notice'$$,
  '23514', null, 'texto acima de 280 caracteres é recusado');

select * from finish();
rollback;
