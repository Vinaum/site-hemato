-- Consultórios: troca o endereço único por uma lista (0 a 5) de {name, address}
-- e aceita o link de incorporação do Google My Maps (mapEmbedUrl).
-- Os demais ramos (ex.: 'notice') foram copiados sem alteração da migração de avisos.
-- Linhas já gravadas não são revalidadas; o painel regrava contact_info no formato novo.

create or replace function public.site_content_is_valid(k text, v jsonb)
returns boolean
language plpgsql
immutable
set search_path = ''
as $$
declare
  allowed text[];
  f text;
  o jsonb;
  d_start date;
  d_end date;
begin
  if v is null or jsonb_typeof(v) <> 'object' then
    return false;
  end if;

  case k
    when 'contact_info' then
      allowed := array['whatsapp', 'whatsappMessage', 'phone', 'phoneDisplay',
                       'email', 'instagram', 'hours', 'mapEmbedUrl', 'offices'];
      for f in select jsonb_object_keys(v) loop
        if not (f = any (allowed)) then return false; end if;      -- campo desconhecido
      end loop;
      foreach f in array allowed loop
        if not (v ? f) then return false; end if;                  -- campo ausente
        if f = 'offices' then
          if jsonb_typeof(v -> f) <> 'array' then return false; end if;
        elsif jsonb_typeof(v -> f) not in ('string', 'null') then
          return false;
        end if;
      end loop;
      if v ->> 'whatsapp' is not null and v ->> 'whatsapp' !~ '^55[0-9]{10,11}$' then return false; end if;
      if v ->> 'phone' is not null and v ->> 'phone' !~ '^55[0-9]{10,11}$' then return false; end if;
      if v ->> 'email' is not null and v ->> 'email' !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then return false; end if;
      if v ->> 'instagram' is not null
         and v ->> 'instagram' !~ '^https://(www\.)?instagram\.com/[A-Za-z0-9._]+/?$' then return false; end if;
      if v ->> 'mapEmbedUrl' is not null
         and (char_length(v ->> 'mapEmbedUrl') > 500
              or v ->> 'mapEmbedUrl' !~ '^https://www\.google\.com/maps/d/(u/[0-9]/)?embed\?mid=[A-Za-z0-9_-]+(&[A-Za-z0-9_.,=%-]+)*$')
         then return false; end if;
      if char_length(coalesce(v ->> 'whatsappMessage', '')) not between 1 and 300 then return false; end if;
      if char_length(coalesce(v ->> 'phoneDisplay', '')) > 40
         or char_length(coalesce(v ->> 'email', '')) > 120
         or char_length(coalesce(v ->> 'hours', '')) > 200 then return false; end if;
      -- consultórios: lista de 0 a 5 itens, cada um exatamente {name, address}
      if jsonb_array_length(v -> 'offices') > 5 then return false; end if;
      for o in select e from jsonb_array_elements(v -> 'offices') as t(e) loop
        if jsonb_typeof(o) <> 'object' then return false; end if;
        if (select count(*) from jsonb_object_keys(o)) <> 2
           or not (o ? 'name') or not (o ? 'address') then return false; end if;
        if jsonb_typeof(o -> 'name') <> 'string' or jsonb_typeof(o -> 'address') <> 'string' then return false; end if;
        if char_length(btrim(o ->> 'name')) not between 1 and 80
           or char_length(o ->> 'name') > 80 then return false; end if;
        if char_length(btrim(o ->> 'address')) not between 1 and 200
           or char_length(o ->> 'address') > 200 then return false; end if;
      end loop;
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
