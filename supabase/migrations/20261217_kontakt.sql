-- Kontaktformular (Rechtsprüfung 17.12.2026, F200) – zugleich Meldeweg für rechtswidrige Inhalte ohne Konto (DSA Art. 16).
-- Nachrichten kann jede Person über die Funktion send_contact absenden; lesen, abhaken und löschen darf nur die Administration.

create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  topic text not null check (topic in ('question', 'report', 'privacy', 'other')),
  email text not null check (char_length(email) between 5 and 200 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  message text not null check (char_length(message) between 5 and 4000),
  content_url text check (content_url is null or char_length(content_url) <= 500),
  good_faith boolean not null default false,
  lang text not null default 'de' check (lang in ('de', 'en')),
  done boolean not null default false
);
alter table public.contact_messages enable row level security;

drop policy if exists "Kontakt lesen (Admin)" on public.contact_messages;
create policy "Kontakt lesen (Admin)" on public.contact_messages for select to authenticated using (public.is_admin());
drop policy if exists "Kontakt abhaken (Admin)" on public.contact_messages;
create policy "Kontakt abhaken (Admin)" on public.contact_messages for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Kontakt löschen (Admin)" on public.contact_messages;
create policy "Kontakt löschen (Admin)" on public.contact_messages for delete to authenticated using (public.is_admin());
grant select, update, delete on public.contact_messages to authenticated;

create or replace function public.send_contact(p_topic text, p_email text, p_message text,
                                               p_url text default null, p_good_faith boolean default false, p_lang text default 'de')
returns void language plpgsql security definer set search_path = '' as $$
begin
  -- Bremse gegen Spam: höchstens 20 Nachrichten pro Stunde insgesamt
  if (select count(*) from public.contact_messages where created_at > now() - interval '1 hour') >= 20 then
    raise exception 'rate_limited';
  end if;
  -- Meldung eines Inhalts: Link und Erklärung in gutem Glauben sind Pflicht
  if p_topic = 'report' and (coalesce(trim(p_url), '') = '' or not coalesce(p_good_faith, false)) then
    raise exception 'report_incomplete';
  end if;
  insert into public.contact_messages (topic, email, message, content_url, good_faith, lang)
  values (p_topic, trim(p_email), trim(p_message), nullif(trim(p_url), ''), coalesce(p_good_faith, false),
          case when p_lang = 'en' then 'en' else 'de' end);
end $$;
revoke execute on function public.send_contact(text, text, text, text, boolean, text) from public;
grant execute on function public.send_contact(text, text, text, text, boolean, text) to anon, authenticated;

-- Löschfrist: Nachrichten nach 12 Monaten löschen (jede Nacht 03:47 UTC)
select cron.schedule('kontakt-loeschfrist', '47 3 * * *',
  $$delete from public.contact_messages where created_at < now() - interval '12 months'$$);
