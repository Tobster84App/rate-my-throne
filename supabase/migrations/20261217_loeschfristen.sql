-- Löschfristen (Rechtsprüfung 17.12.2026, F201): Daten nicht länger aufheben als nötig (Art. 5 Abs. 1 lit. e DSGVO).
-- Kurzmeldungen und Daumen sind nur 48 Stunden sichtbar → nach 30 Tagen löschen.
-- Meldungen zu Bewertungen werden beim Erledigen gelöscht; liegengebliebene nach 6 Monaten.
-- Läuft jede Nacht um 03:41 Uhr UTC.

select cron.schedule('loeschfristen', '41 3 * * *', $$
  delete from public.toilet_reports where created_at < now() - interval '30 days';
  delete from public.toilet_votes   where created_at < now() - interval '30 days';
  delete from public.review_reports where created_at < now() - interval '6 months';
$$);

-- Zur Kontrolle: zeigt den neuen Zeitplan
select jobname, schedule from cron.job where jobname = 'loeschfristen';
