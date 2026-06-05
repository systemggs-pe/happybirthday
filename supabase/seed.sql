insert into public.event_settings (
  id,
  event_title,
  birthday_hosts,
  event_starts_at,
  event_timezone,
  venue_name,
  venue_address,
  venue_lat,
  venue_lng,
  google_maps_url,
  invitation_template,
  reveal_copy,
  call_audio_src,
  ambient_audio_src
) values (
  'primary',
  'Scary Birthday Double Feature',
  array['Cumpleanero 1', 'Cumpleanero 2'],
  '2026-10-31 21:00:00-05',
  'America/Lima',
  'Ubicacion secreta',
  'Edita esta direccion desde el panel admin',
  -18.0066000,
  -70.2463000,
  null,
  'Bienvenido {nombre}. Estas en la lista. La funcion empieza pronto y tu asiento esta reservado para sobrevivir hasta el pastel.',
  'La ubicacion se revelara solo para invitados verificados.',
  '/audio/call.mp3',
  '/audio/ambient.mp3'
)
on conflict (id) do nothing;

insert into public.guests (dni, full_name, source, invitation_text)
values
  ('40000000', 'Invitado Demo', 'admin', 'Tu pase esta confirmado para la funcion privada. No olvides mirar detras de la puerta.'),
  ('40000001', 'Sobreviviente Demo', 'admin', null)
on conflict (dni) do nothing;
