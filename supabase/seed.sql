-- Dados apenas do ambiente LOCAL (aplicados em "supabase db reset").
insert into public.site_content (key, value) values (
  'contact_info',
  jsonb_build_object(
    'whatsapp', '5511933749848',
    'whatsappMessage', 'Olá, Dr. Marco Aurélio! Vim pelo site e gostaria de agendar uma consulta. Poderia me informar os horários disponíveis?',
    'phone', null,
    'phoneDisplay', null,
    'email', null,
    'instagram', null,
    'hours', 'Segunda a sexta, das 8h às 18h',
    'mapEmbedUrl', null,
    'offices', jsonb_build_array(
      jsonb_build_object('name', 'Livance Av. Paulista',
        'address', 'Av. Paulista, 2064 - 21º andar - Bela Vista, São Paulo - SP, 01310-200'),
      jsonb_build_object('name', 'Oncologia D''Or Alphaville',
        'address', 'Alameda Araguaia, 2550 - 7º andar - Alphaville Industrial, Barueri - SP, 06455-000'),
      jsonb_build_object('name', 'Oncologia D''Or Osasco',
        'address', 'R. dos Marianos, 443 - Centro, Osasco - SP, 06016-050')
    )
  )
)
on conflict (key) do nothing;
