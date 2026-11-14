-- Bloco "notice" (aviso temporário): validação junto com a de contatos.
create or replace function public.site_content_is_valid(k text, v jsonb)
returns boolean
language plpgsql
immutable
set search_path = ''
as $$
declare
  allowed text[];
  f text;
  d_start date;
  d_end date;
begin
  if v is null or jsonb_typeof(v) <> 'object' then
    return false;
  end if;

  case k
    when 'contact_info' then
      allowed := array['whatsapp', 'whatsappMessage', 'phone', 'phoneDisplay',
                       'email', 'instagram', 'address', 'hours'];
      for f in select jsonb_object_keys(v) loop
        if not (f = any (allowed)) then return false; end if;
      end loop;
      foreach f in array allowed loop
        if not (v ? f) then return false; end if;
        if jsonb_typeof(v -> f) not in ('string', 'null') then return false; end if;
      end loop;
      if v ->> 'whatsapp' is not null and v ->> 'whatsapp' !~ '^55[0-9]{10,11}$' then return false; end if;
      if v ->> 'phone' is not null and v ->> 'phone' !~ '^55[0-9]{10,11}$' then return false; end if;
      if v ->> 'email' is not null and v ->> 'email' !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then return false; end if;
      if v ->> 'instagram' is not null
         and v ->> 'instagram' !~ '^https://(www\.)?instagram\.com/[A-Za-z0-9._]+/?$' then return false; end if;
      if char_length(coalesce(v ->> 'whatsappMessage', '')) not between 1 and 300 then return false; end if;
      if char_length(coalesce(v ->> 'phoneDisplay', '')) > 40
         or char_length(coalesce(v ->> 'email', '')) > 120
         or char_length(coalesce(v ->> 'address', '')) > 200
         or char_length(coalesce(v ->> 'hours', '')) > 200 then return false; end if;
      return true;

    when 'notice' then
      allowed := array['enabled', 'message', 'startsOn', 'endsOn'];
      for f in select jsonb_object_keys(v) loop
        if not (f = any (allowed)) then return false; end if;
      end loop;
      foreach f in array allowed loop
        if not (v ? f) then return false; end if;
      end loop;
      if jsonb_typeof(v -> 'enabled') <> 'boolean' then return false; end if;
      if jsonb_typeof(v -> 'message') <> 'string' then return false; end if;
      if jsonb_typeof(v -> 'startsOn') not in ('string', 'null')
         or jsonb_typeof(v -> 'endsOn') not in ('string', 'null') then return false; end if;
      if char_length(v ->> 'message') > 280 then return false; end if;
      if (v ->> 'enabled')::boolean and char_length(btrim(v ->> 'message')) = 0 then return false; end if;
      if v ->> 'startsOn' is not null and v ->> 'startsOn' !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then return false; end if;
      if v ->> 'endsOn' is not null and v ->> 'endsOn' !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then return false; end if;
      begin
        d_start := (v ->> 'startsOn')::date;
        d_end := (v ->> 'endsOn')::date;
      exception when others then
        return false;  -- data inexistente, ex.: 2026-02-30
      end;
      if d_start is not null and d_end is not null and d_end < d_start then return false; end if;
      return true;

    else
      return false;
  end case;
end;
$$;
