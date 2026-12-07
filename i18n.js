// Texte für Startseite und Karte in Deutsch und Englisch.
// Sprache: ?lang=de|en in der Adresse > gespeicherte Wahl > Browsersprache (Deutsch, sonst Englisch).
const I18N = {
  de: {
    // Gemeinsam
    "lang.other": "EN", "lang.switch": "Switch to English",
    "brand.home": "Zur Startseite",
    "close": "Schließen", "cancel": "Abbrechen", "yes": "ja", "no": "nein",
    "cat.clean": "Sauberkeit", "cat.equip": "Ausstattung", "cat.access": "Erreichbarkeit",
    "auth.register": "Konto erstellen", "auth.login": "Anmelden", "auth.email": "E-Mail-Adresse",
    "auth.username": "Benutzername", "auth.password": "Passwort",
    "auth.haveAccount": "Ich habe schon ein Konto", "auth.newAccount": "Neues Konto erstellen",
    "auth.taken": "Dieser Benutzername ist schon vergeben.",
    "auth.regFailed": "Registrierung fehlgeschlagen: {e}",
    "auth.almostTitle": "Fast geschafft",
    "auth.almostText": "Wir haben dir eine E-Mail an <strong>{email}</strong> geschickt. Bestätige deine Adresse über den Link darin und melde dich danach hier an.",
    "auth.confirmFirst": "Bitte bestätige zuerst deine E-Mail-Adresse.",
    "auth.wrong": "E-Mail oder Passwort ist falsch.",
    "auth.logout": "Abmelden",
    "auth.forgot": "Passwort vergessen?", "auth.resetTitle": "Passwort zurücksetzen",
    "auth.resetText": "Gib deine E-Mail-Adresse ein. Wir schicken dir einen Link, mit dem du ein neues Passwort festlegen kannst.",
    "auth.resetSend": "Link senden", "auth.back": "Zurück zur Anmeldung",
    "auth.resetSent": "Falls es ein Konto mit dieser Adresse gibt, ist der Link unterwegs. Schau auch im Spam-Ordner nach.",
    "auth.resetFailed": "Senden fehlgeschlagen: {e}",
    "auth.newPwTitle": "Neues Passwort festlegen", "auth.newPw": "Neues Passwort", "auth.newPwSave": "Passwort speichern",
    "auth.newPwDone": "Dein neues Passwort ist gespeichert.", "auth.newPwFailed": "Speichern fehlgeschlagen: {e}",
    "acc.changePw": "Passwort ändern", "acc.delete": "Konto löschen", "acc.deleteTitle": "Konto wirklich löschen?",
    "acc.deleteText": "Dein Konto, dein Benutzername und alle deine Bewertungen werden endgültig gelöscht. Toiletten, die du eingetragen hast, bleiben ohne deinen Namen für die Community erhalten. Das lässt sich nicht rückgängig machen.",
    "acc.deleteConfirm": "Ja, endgültig löschen", "acc.deleted": "Dein Konto wurde gelöscht. Schade, dass du gehst!",
    "acc.deleteFailed": "Löschen fehlgeschlagen: {e}",
    "mod.delete": "Löschen", "mod.deleteSure": "Wirklich löschen?", "mod.deleteFailed": "Löschen nicht möglich: {e}",
    "mod.notAllowed": "Das darfst du nicht löschen.",
    "mod.report": "Melden", "mod.reported": "Gemeldet – danke!", "mod.reportTitle": "Warum meldest du diese Bewertung?",
    "mod.reason.offensive": "Beleidigend oder unangemessen", "mod.reason.spam": "Spam oder Werbung",
    "mod.reason.wrong": "Falsche Angaben", "mod.reason.other": "Sonstiges",
    "mod.note": "Anmerkung (optional)", "mod.send": "Meldung senden", "mod.reportFailed": "Melden fehlgeschlagen: {e}",
    "mod.reports": "Meldungen ({n})", "mod.reportsTitle": "Gemeldete Bewertungen",
    "mod.noReports": "Keine offenen Meldungen. Alles sauber im Königreich.",
    "mod.reportCount": "{n}× gemeldet", "mod.byUser": "von {u}", "mod.noComment": "(ohne Kommentar)",
    "mod.dismiss": "Meldungen verwerfen", "mod.deleteReview": "Bewertung löschen", "mod.show": "Auf Karte zeigen", "mod.admin": "Admin",
    "hist.recent": "Letzte 3 Monate", "hist.before": "davor", "hist.better": "besser", "hist.worse": "schlechter", "hist.same": "unverändert",
    "hist.again": "Erneut bewerten", "hist.wait": "Deine letzte Bewertung ist vom {d}. Eine neue ist ab dem {next} möglich.",
    "hist.tooSoon": "Du kannst diesen Thron frühestens 30 Tage nach deiner letzten Bewertung erneut bewerten.",
    "acc.rename": "Benutzernamen ändern", "acc.newName": "Neuer Benutzername", "acc.renameSave": "Speichern",
    "acc.renameHint": "3–30 Zeichen, ohne @. Der Name ist bei deinen Bewertungen öffentlich sichtbar.",
    "acc.renamed": "Gespeichert. Du heißt jetzt {u}.", "acc.err.taken": "Dieser Benutzername ist schon vergeben.",
    "acc.err.length": "Der Benutzername muss 3 bis 30 Zeichen lang sein.", "acc.err.at": "Der Benutzername darf kein @ enthalten.",
    "acc.err.other": "Ändern fehlgeschlagen: {e}",
    "link.confirmTitle": "E-Mail-Adresse bestätigen", "link.go": "Weiter",
    "link.text": "Tippe auf „Weiter“, um fortzufahren. (Dieser Zwischenschritt schützt deinen Link vor automatischen Link-Prüfern mancher Mailprogramme.)",
    "link.confirmed": "Deine E-Mail-Adresse ist bestätigt. Willkommen im Hofstaat!",
    "link.invalidTitle": "Link ungültig", "link.newLink": "Neuen Link anfordern",
    "link.invalid": "Dieser Link ist abgelaufen oder wurde schon benutzt. Fordere einfach einen neuen an.",
    "f.title": "Filter", "f.free": "Kostenlos", "f.wheelchair": "Barrierefrei", "f.changing": "Mit Wickeltisch",
    "f.good": "Ab 4 Sternen", "f.rated": "Nur bewertete", "f.apply": "Anwenden", "f.reset": "Alle zurücksetzen",
    "f.family": "Familienfreundlich", "f.open": "Jetzt geöffnet",
    "pw.show": "Passwort anzeigen", "pw.hide": "Passwort verbergen",
    "share.btn": "📤 Teilen", "share.text": "Hier gibt's einen Thron: {name} 🚽 – gefunden mit Rate My Throne", "share.textRated": "Dieser Thron hat {s} von 5 👑: {name} – gefunden mit Rate My Throne",
    "share.whatsapp": "WhatsApp", "share.copy": "Link kopieren", "share.copied": "Link kopiert ✓",
    "adm.pCity": "Städte", "adm.topCities": "Beliebteste Städte-Seiten (30 Tage)", "adm.noCities": "Noch keine Aufrufe der Städte-Seiten gezählt.",
    "toc.title": "Inhalt", "h.toc.how": "So geht's", "h.toc.tow": "Thron der Woche", "h.toc.comm": "Warum Community?", "h.toc.plan": "Vorab planen", "h.toc.join": "Mitmachen", "h.toc.faq": "Fragen",
    "h.toc.kl": "Klodwig", "h.kl.eyebrow": "Unser Maskottchen", "h.kl.title": "Darf ich vorstellen: Klodwig der Erste",
    "h.kl.text": "Herrscher über alle Throne. Klodwig testet, staunt und verkündet königliche Erlässe – in kurzen Videos für alle, die unterwegs mal müssen.",
    "h.kl.yt": "▶️ Klodwigs Welt auf YouTube", "h.kl.ig": "📸 Instagram", "h.kl.alt": "Klodwig der Erste, das Maskottchen von Rate My Throne: eine Krone mit Gesicht im Toilettensitz",
    "rank.btn": "Ranglisten", "rank.title": "🏆 Ranglisten", "rank.tab.gold": "✨ Goldene Throne", "rank.tab.court": "👑 Hofstaat",
    "rank.gold.explain": "Die bestbewerteten Throne im sichtbaren Kartenausschnitt. Gezählt werden nur Toiletten mit mindestens 3 Bewertungen – damit kein einzelner Glückstreffer gleich gekrönt wird. Tipp: Karte verschieben, dann neu öffnen.",
    "rank.gold.empty": "Hier hat noch kein Thron 3 Bewertungen. Bewerte die Toiletten in deiner Gegend – vielleicht krönst du den ersten goldenen Thron!",
    "rank.gold.zoom": "Zoom etwas näher heran, dann zeigen wir dir die Rangliste für diese Gegend.",
    "rank.court.explain": "Wer diesen Monat die meisten Bewertungen geschrieben hat. Jede Bewertung zählt – auch eine erneute nach 30 Tagen. Am Monatsersten beginnt das Rennen von vorn.",
    "rank.court.empty": "Diesen Monat hat noch niemand bewertet. Die Krone ist noch zu haben!",
    "rank.error": "Die Rangliste konnte gerade nicht geladen werden.",
    "rank.reviews": "{n} Bewertungen", "rank.reviews1": "1 Bewertung",
    "rank.titles.title": "Ehrentitel – so steigst du auf",
    "rank.titles.explain": "Für jede Bewertung steigst du im Hofstaat auf. Dein Titel steht neben deinem Benutzernamen bei jeder Bewertung.",
    "rank.t1": "Knappe", "rank.t2": "Ritter des Throns", "rank.t3": "Burgherr*in", "rank.t4": "Herzog*in der Hygiene", "rank.t5": "Majestät",
    "rank.from": "ab {n}", "rank.mine": "Dein Rang",
    "rank.progress": "{n} Bewertungen – noch {k} bis „{next}“", "rank.max": "{n} Bewertungen – höchster Rang erreicht! 👑",
    "rank.none": "Noch keine Bewertung – mit der ersten wirst du „🪣 Knappe“.",
    "h.tow.eyebrow": "👑 Thron der Woche · KW {w}", "h.tow.count": "/ 5 · {n} Bewertungen diese Woche", "h.tow.count1": "/ 5 · 1 Bewertung diese Woche",
    "h.tow.go": "Auf der Karte ansehen", "h.tow.emptyTitle": "Diese Woche bleibt der Thron leer",
    "h.tow.empty": "Bewerte als Erste*r und setz die Krone auf – der beste Thron der Woche erscheint hier.",
    "h.tow.explain": "Gekrönt wird die Toilette mit der besten Durchschnittsnote aus den Bewertungen dieser Woche (Montag bis Sonntag).",
    "h.faq.q7": "Was bedeuten Thron der Woche, Goldene Throne und Ehrentitel?",
    "h.faq.a7": "Thron der Woche: die bestbewertete Toilette der laufenden Woche. Goldene Throne (🏆 auf der Karte): die besten Toiletten in der Gegend, die du gerade ansiehst – nur mit mindestens 3 Bewertungen. Hofstaat: wer diesen Monat am meisten bewertet hat. Ehrentitel bekommst du für deine Bewertungen: 🪣 Knappe ab 1, ⚔️ Ritter des Throns ab 5, 🏰 Burgherr*in ab 15, 🎖️ Herzog*in der Hygiene ab 30, 👑 Majestät ab 60.",
    "m.chip.openNow": "🟢 Jetzt geöffnet", "m.chip.closedNow": "🔴 Jetzt geschlossen",
    "f.hint": "Bei „Jetzt geöffnet“, „Kostenlos“, „Barrierefrei“ und „Wickeltisch“ bleiben Toiletten ohne Angabe sichtbar – in der Detailansicht steht dann „noch keine Angabe“. „Familienfreundlich“ zeigt nur Throne, die in Bewertungen so eingestuft wurden.",
    "m.chip.family": "👪 Familienfreundlich",
    "live.checked": "Zuletzt geprüft {ago}", "live.never": "Noch nie geprüft – sei die erste Person!", "live.ask": "Wie ist es gerade?",
    "live.k.ok": "✅ Alles in Ordnung", "live.k.no_paper": "🧻 Kein Papier", "live.k.dirty": "🤢 Verschmutzt", "live.k.closed": "🔒 Geschlossen", "live.k.broken": "🛠️ Defekt",
    "live.votes": "👍 {up} · 👎 {down} in den letzten 48 Std.", "live.voteHint": "Gerade hier?", "live.loginMore": "Mit Konto kannst du genauer melden, z. B. „kein Papier“.",
    "live.votedAlready": "Danke – du hast hier heute schon abgestimmt.", "live.thanks": "Danke für deine Meldung!",
    "live.tooSoon": "Du hast diesen Thron vor Kurzem schon gemeldet. Eine neue Meldung geht nach einer Stunde.", "live.failed": "Melden fehlgeschlagen: {e}",
    "ago.now": "gerade eben", "ago.min": "vor {n} Min.", "ago.h": "vor {n} Std.", "ago.d1": "vor 1 Tag", "ago.d": "vor {n} Tagen",
    "crit.hint": "Nur antippen, worauf du geachtet hast – der Rest zählt nicht.", "crit.title": "Was war da?", "crit.kidsTitle": "Mit Kind", "crit.of": "{k} von {n}",
    "crit.paper": "Papier", "crit.soap": "Seife", "crit.dryer": "Handtrocknung", "crit.smell_ok": "Riecht okay", "crit.lock_ok": "Schloss funktioniert",
    "crit.stroller": "Platz für Kinderwagen", "crit.kids_seat": "Kindersitz/Aufsatz", "crit.family": "Familienfreundlich",
    "m.chip.free": "Kostenlos", "m.chip.unknown": "noch keine Angabe", "m.chip.limited": "eingeschränkt",
    "m.info.toiletsFiltered": "im Kartenausschnitt, mit Filter",
    "adm.stats": "Statistik", "adm.statsTitle": "Seitenaufrufe", "adm.today": "Heute", "adm.week": "Letzte 7 Tage", "adm.month": "Letzte 30 Tage", "adm.total": "Gesamt",
    "adm.pHome": "Startseite", "adm.pMap": "Karte", "adm.noData": "Noch keine Aufrufe gezählt.",
    "adm.statsHint": "Gezählt werden Aufrufe von Startseite und Karte – ohne Cookies und ohne Daten über die Person. Neu laden zählt mit, bekannte Suchmaschinen-Roboter nicht. Tage nach UTC (Mitternacht = 1 Uhr deutscher Winterzeit).",
    "adm.users": "Nutzer", "adm.usersTitle": "Angemeldete Nutzer", "adm.summary": "{n} Konten, davon {c} bestätigt",
    "adm.since": "seit {d}", "adm.last": "zuletzt angemeldet {d}", "adm.never": "noch nie angemeldet", "adm.unconfirmed": "E-Mail unbestätigt",
    "adm.counts": "{r} Bewertungen · {t} eingetragene Toiletten", "adm.noName": "(ohne Namen)", "adm.failed": "Laden fehlgeschlagen: {e}",
    "s.btn": "Ort suchen", "s.title": "Ort suchen", "s.placeholder": "Adresse, Ort oder Sehenswürdigkeit", "s.go": "Suchen",
    "s.hint": "Plane deine Toilettenpause vorab: Such dir einen Ort aus – „Nächsten Thron finden“ sucht dann ab dort statt ab deinem Standort.",
    "s.searching": "Suche …", "s.none": "Nichts gefunden. Versuch es mit einer anderen Schreibweise oder mit Ort und Straße.",
    "s.failed": "Suche fehlgeschlagen: {e}", "s.clear": "Suchort entfernen", "s.credit": "Ortssuche: Nominatim · © OpenStreetMap-Mitwirkende",
    "m.info.fromPlan": "vom Suchort, ca. {min} Min. zu Fuß", "m.detail.awayPlan": "{d} vom Suchort · ca. {min} Min. zu Fuß · ",
    "toilet.delete": "Toilette löschen", "toilet.deleteSure": "Wirklich löschen? Bewertungen dazu werden mitgelöscht.",
    "toilet.deleteYes": "Ja, löschen", "toilet.deleted": "Toilette gelöscht.",
    "toilet.notAllowed": "Diese Toilette wurde schon von anderen bewertet. Löschen kann sie jetzt nur noch ein Admin.",
    "toilet.deleteFailed": "Löschen fehlgeschlagen: {e}",

    // Startseite
    "h.title": "Öffentliche Toilette in der Nähe finden & bewerten – Rate My Throne",
    "h.description": "Finde die nächste öffentliche Toilette – kostenlos, mit Wickeltisch oder barrierefrei, mit Öffnungszeiten und ehrlichen Bewertungen.",
    "h.nav.how": "So geht's", "h.nav.join": "Anmelden", "h.nav.map": "Zur Karte",
    "h.h1": "Du musst.<br><em>Wir wissen, wo.</em>",
    "h.lead": "Öffentliche Toiletten in deiner Nähe – mit Bewertung, Öffnungszeiten und Wickeltisch.",
    "h.cta.map": "Karte öffnen", "h.cta.mapSub": "Toiletten in deiner Nähe", "h.cta.mapAria": "Karte mit Toiletten in deiner Nähe öffnen", "h.cta.join": "Kostenlos mitmachen und bewerten",
    "h.stat.reviews": "Bewertungen", "h.stat.members": "Mitglieder im Hofstaat", "h.stat.toilets": "neu entdeckte Throne",
    "h.stat.all": "Toiletten auf der Karte", "h.stat.free": "davon kostenlos", "h.stat.changing": "mit Wickeltisch",
    "h.court.title": "Der Hofstaat wächst 👑", "h.court.new": "Jede Bewertung hilft der nächsten Person mit Druck. Rate My Throne ist ganz neu – sei bei den ersten dabei.",
    "h.court.text": "Jede Bewertung hilft der nächsten Person mit Druck. So viel hat der Hofstaat schon geschafft:", "h.court.go": "Jetzt mitmachen →",
    "h.film.aria": "Werbefilm: So funktioniert Rate My Throne",
    "h.explain.aria": "Erklärfilm: So funktioniert die Bewertung", "h.explain.caption": "So funktioniert die Bewertung – in 54 Sekunden.",
    "h.how.eyebrow": "So geht's", "h.how.title": "Drei Schritte. Keine Panik.",
    "h.step1.title": "Finden",
    "h.step1.text": "Karte auf, „Nächsten Thron finden“ drücken. Du siehst sofort, wie weit es ist, ob gerade geöffnet ist – und ob grün (Paradies), gelb (geht so) oder rot (lieber noch durchhalten).",
    "h.step2.title": "Hingehen",
    "h.step2.text": "Ein Tipp, und Google Maps lotst dich hin. Kostenlos, barrierefrei, Wickeltisch? Weißt du, bevor du die Klinke anfasst.",
    "h.step3.title": "Bewerten & melden",
    "h.step3.text": "Sterne für Sauberkeit, Ausstattung und Erreichbarkeit – oder kurz melden, wie es gerade ist: kein Papier, geschlossen, alles top. Die nächste Person in Not wird dich dafür lieben.",
    "h.comm.eyebrow": "Warum Community?",
    "h.comm.title": "Die Karte weiß, wo. Du weißt, was hinter der Tür wartet.",
    "h.comm.lead": "Wo Toiletten stehen, verrät uns OpenStreetMap. Ob Papier da ist, ob's sauber ist oder ob die Tür seit Wochen klemmt, weiß nur, wer gerade dort war. Jede Bewertung rettet jemandem den Tag.",
    "h.comm.c1.title": "Ehrliche Noten in drei Kategorien",
    "h.comm.c1.text": "Sauberkeit, Ausstattung, Erreichbarkeit – statt einer Zahl, die nichts verrät.",
    "h.comm.c2.title": "Wie ist es gerade? Live statt von gestern",
    "h.comm.c2.text": "Kurzmeldungen der letzten 48 Stunden und Daumen hoch/runter – auch ohne Konto. So weißt du, ob jetzt Papier da ist, nicht nur, wie es vor einem Jahr war.",
    "h.comm.c3.title": "Fehlende Throne eintragen",
    "h.comm.c3.text": "Du kennst ein Geheimversteck, das noch fehlt? Ein Tipp, und alle profitieren.",
    "h.sample.tag": "Beispiel", "h.sample.name": "WC am Hauptbahnhof, Ebene −1",
    "h.sample.count": "/ 5 · 12 Bewertungen",
    "h.sample.chip1": "Barrierefrei", "h.sample.chip2": "Wickeltisch", "h.sample.open": "🟢 Jetzt geöffnet",
    "h.sample.live": "<b>Zuletzt gemeldet:</b> ✅ Alles in Ordnung · 👍 5 👎 0",
    "h.sample.quote": "„Gut ausgeschildert, frisch geputzt, Seife da. Kostet 1 €, jeder Cent wert.“",
    "h.sample.cite": "Beispielkommentar", "h.sample.aria": "Beispiel einer Bewertung",
    "h.plan.eyebrow": "Vorab planen", "h.plan.title": "Toilettenpause? Plan sie, bevor's drückt.",
    "h.plan.lead": "Ausflug in den Zoo, Wochenende in der Altstadt, Wandertag mit Kindern: Such dir dein Ziel schon zu Hause aus und sieh, welche Throne dort warten – statt vor Ort im Ernstfall zu suchen.",
    "h.plan.c1.title": "Ortssuche", "h.plan.c1.text": "Adresse, Stadt oder Sehenswürdigkeit eingeben – „Nächsten Thron finden“ sucht dann ab dort statt ab deinem Standort.",
    "h.plan.c2.title": "Filter für das, was du brauchst", "h.plan.c2.text": "Jetzt geöffnet, kostenlos, barrierefrei, mit Wickeltisch oder nur Throne ab 4 Sternen – mit einem Tipp.",
    "h.plan.c3.title": "Ideal mit Kind", "h.plan.c3.text": "Wickeltisch, Platz für den Kinderwagen, Kindersitz: Throne mit 👪-Abzeichen haben Eltern schon geprüft. Weg geplant, Ausflug entspannt – wenn's pressiert, weißt du schon, wohin.",
    "h.plan.cta": "Ort suchen", "h.plan.aria": "Beispiel einer Ortssuche mit Filtern",
    "h.plan.demoQuery": "Zoo, Haupteingang", "h.plan.demoF1": "Wickeltisch", "h.plan.demoF2": "Kostenlos", "h.plan.demoF3": "Ab 4 Sternen",
    "h.plan.demoName": "WC am Spielplatz", "h.plan.demoInfo": "Wickeltisch · kostenlos · 8 Bewertungen", "h.plan.demoDist": "120 m",
    "h.join.eyebrow": "Mitmachen", "h.join.title": "Werde Teil des Hofstaats",
    "h.join.lead": "Suchen geht ohne Konto. Zum Bewerten und Eintragen brauchst du nur E-Mail, Benutzernamen und Passwort. Kostenlos. Kein Abo. Keine Krone nötig.",
    "h.join.hint": "Passwort mindestens 8 Zeichen, Benutzername ohne @. Dein Benutzername ist bei deinen Bewertungen sichtbar, deine E-Mail-Adresse nicht.",
    "h.join.confirm": "Fast geschafft: Bestätige deine E-Mail-Adresse über den Link, den wir dir geschickt haben.",
    "h.join.signedIn": "Angemeldet als <strong>{u}</strong>.",
    "h.faq.eyebrow": "Fragen & Antworten", "h.faq.title": "Was du wissen willst",
    "h.faq.q1": "Kostet das was?", "h.faq.a1": "Nein. Pinkeln kostet manchmal Geld – wir nicht.",
    "h.faq.q2": "Woher kommen die Toiletten auf der Karte?", "h.faq.a2": "Die Standorte stammen aus OpenStreetMap, einer freien Weltkarte, die von Freiwilligen gepflegt wird. Dazu kommen Throne, die unsere Community selbst einträgt.",
    "h.faq.q3": "Brauche ich ein Konto?", "h.faq.a3": "Zum Suchen, Filtern und Planen nicht. Zum Bewerten und Eintragen schon – damit hinter jeder Bewertung ein echter Mensch steht. Denselben Thron kannst du frühestens nach 30 Tagen erneut bewerten, so bleibt die Wertung fair.",
    "h.faq.q4": "In welchen Städten funktioniert das?", "h.faq.a4": "Überall, wo OpenStreetMap öffentliche Toiletten kennt – also in sehr vielen Städten weltweit. Bewertungen gibt es dort, wo unsere Community schon war – jede neue Bewertung macht die Karte für alle besser. Fehlt ein Thron, trägst du ihn mit einem Tipp selbst ein.",
    "h.faq.q6": "Woher weiß ich, ob die Toilette gerade offen und benutzbar ist?", "h.faq.a6": "Wo Öffnungszeiten hinterlegt sind, zeigen wir „Jetzt geöffnet“ oder „Jetzt geschlossen“ – und der Filter blendet Geschlossenes aus. Was gerade los ist (kein Papier, defekt, alles top), melden Besucher live; Meldungen bleiben 48 Stunden sichtbar.",
    "h.faq.q5": "Muss ich meinen Standort freigeben?", "h.faq.a5": "Nein. Den Standort brauchst du nur, wenn du den nächsten Thron von dort aus finden willst – sonst suchst du einfach nach einem Ort. Dein Standort wird nur in deinem Browser verwendet und nicht gespeichert.",
    "h.footer.osm": "Kartendaten © <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener\">OpenStreetMap</a>-Mitwirkende",
    "h.footer.map": "Karte", "h.footer.cities": "Toiletten nach Stadt", "h.footer.insta": "📸 Instagram", "h.footer.yt": "▶️ YouTube", "h.footer.imprint": "Impressum", "h.footer.privacy": "Datenschutz", "h.footer.soon": "Folgt vor dem offiziellen Start",

    // Karte
    "m.title": "Toiletten-Karte · Rate My Throne",
    "m.osmCredit": "OpenStreetMap-Mitwirkende",
    "m.info.aria": "Übersicht für den Kartenausschnitt", "m.info.heading": "Hier in der Gegend",
    "m.info.toilets": "Toiletten", "m.info.toiletsNote": "im sichtbaren Kartenausschnitt",
    "m.info.avg": "Ø Bewertung", "m.info.noReviews": "noch keine Bewertungen", "m.info.ratedOf": "{n} von {m} bewertet",
    "m.info.nearest": "Nächste", "m.info.fromCenter": "ab Kartenmitte", "m.info.fromYou": "von deinem Standort, ca. {min} Min. zu Fuß", "m.info.noneLoaded": "keine geladen",
    "m.btn.nearest": "Nächsten Thron finden", "m.fab.add": "Toilette hinzufügen", "m.fab.locate": "Zu meinem Standort",
    "m.ad": "Anzeige · Werbefläche (Platzhalter)",
    "m.status.zoom": "Zum Laden der Toiletten näher heranzoomen",
    "m.status.importing": "Diese Gegend ist neu für uns – wir holen die Toiletten aus OpenStreetMap. Beim ersten Mal kann das bis zu einer Minute dauern …",
    "m.status.importBusy": "Diese Gegend wird gerade importiert. Wir versuchen es gleich noch mal …", "m.status.loading": "Lade Throne …",
    "m.status.partial": "Laden teilweise fehlgeschlagen: {e}", "m.status.locating": "Suche Standort …",
    "m.status.searching": "Suche nächsten Thron …", "m.status.fallback": "Kein Standort – ich suche ab Kartenmitte",
    "m.status.none": "Weit und breit kein Thron. Zoom etwas heraus und versuch es nochmal.",
    "m.status.tapMap": "Tippe auf die Karte, wo die Toilette ist",
    "m.err.noGeo": "Dein Browser unterstützt keine Standortabfrage.",
    "m.err.geo": "Standort nicht verfügbar. Bitte Standortfreigabe im Browser erlauben.",
    "m.err.osm": "Toilettendaten", "m.err.own": "Community-Toiletten", "m.err.reviews": "Bewertungen",
    "m.toilet.default": "Öffentliche Toilette", "m.toilet.by": "Rate My Throne (von {u})", "m.toilet.community": "Rate My Throne (Community)",
    "m.detail.away": "{d} entfernt · ca. {min} Min. zu Fuß · ", "m.detail.source": "Quelle: {s}", "m.detail.hours": " · Öffnungszeiten: {h}",
    "m.chip.fee": "Kostenpflichtig", "m.chip.wheelchair": "Rollstuhlgerecht", "m.chip.changing": "Wickeltisch",
    "m.detail.noReviews": "Noch keine Bewertung. Sei die erste Person, die diesen Thron bewertet.",
    "m.detail.count1": "1 Bewertung", "m.detail.countN": "{n} Bewertungen",
    "m.detail.route": "Route in Google Maps", "m.detail.loginToRate": "Zum Bewerten anmelden",
    "m.detail.already": "Du hast diesen Thron schon bewertet.", "m.detail.rate": "Bewerten",
    "m.review.free": "kostenlos", "m.review.barrierfree": "barrierefrei", "m.review.changing": "Wickeltisch",
    "m.rate.title": "{name} bewerten", "m.rate.star": "{cat}: {n} von 5",
    "m.rate.free": "kostenlos", "m.rate.barrierfree": "barrierefrei", "m.rate.changing": "Wickeltisch vorhanden",
    "m.rate.comment": "Kommentar (optional)", "m.rate.placeholder": "Thron oder Tatort?",
    "m.rate.save": "Bewertung speichern", "m.rate.missing": "Bitte alle drei Kategorien mit Sternen bewerten.",
    "m.rate.failed": "Speichern fehlgeschlagen: {e}",
    "m.user.hello": "Hallo {u}",
    "m.add.title": "Neuer Thron", "m.add.name": "Name oder Beschreibung", "m.add.placeholder": "z. B. WC im Bahnhof, Untergeschoss",
    "m.add.fee": "kostenpflichtig", "m.add.wheel": "rollstuhlgerecht", "m.add.changing": "Wickeltisch", "m.add.save": "Toilette speichern"
  },

  en: {
    "lang.other": "DE", "lang.switch": "Auf Deutsch wechseln",
    "brand.home": "Back to home",
    "close": "Close", "cancel": "Cancel", "yes": "yes", "no": "no",
    "cat.clean": "Cleanliness", "cat.equip": "Supplies", "cat.access": "Accessibility",
    "auth.register": "Create account", "auth.login": "Sign in", "auth.email": "Email address",
    "auth.username": "Username", "auth.password": "Password",
    "auth.haveAccount": "I already have an account", "auth.newAccount": "Create a new account",
    "auth.taken": "That username is already taken.",
    "auth.regFailed": "Sign-up failed: {e}",
    "auth.almostTitle": "Almost there",
    "auth.almostText": "We've sent an email to <strong>{email}</strong>. Confirm your address via the link in it, then sign in here.",
    "auth.confirmFirst": "Please confirm your email address first.",
    "auth.wrong": "Wrong email or password.",
    "auth.logout": "Sign out",
    "auth.forgot": "Forgot password?", "auth.resetTitle": "Reset password",
    "auth.resetText": "Enter your email address. We'll send you a link to set a new password.",
    "auth.resetSend": "Send link", "auth.back": "Back to sign in",
    "auth.resetSent": "If an account exists for this address, the link is on its way. Check your spam folder too.",
    "auth.resetFailed": "Couldn't send: {e}",
    "auth.newPwTitle": "Set a new password", "auth.newPw": "New password", "auth.newPwSave": "Save password",
    "auth.newPwDone": "Your new password has been saved.", "auth.newPwFailed": "Couldn't save: {e}",
    "acc.changePw": "Change password", "acc.delete": "Delete account", "acc.deleteTitle": "Really delete your account?",
    "acc.deleteText": "Your account, your username and all your reviews will be deleted permanently. Toilets you added stay available to the community without your name. This cannot be undone.",
    "acc.deleteConfirm": "Yes, delete permanently", "acc.deleted": "Your account has been deleted. Sorry to see you go!",
    "acc.deleteFailed": "Couldn't delete: {e}",
    "mod.delete": "Delete", "mod.deleteSure": "Really delete?", "mod.deleteFailed": "Couldn't delete: {e}",
    "mod.notAllowed": "You're not allowed to delete this.",
    "mod.report": "Report", "mod.reported": "Reported – thank you!", "mod.reportTitle": "Why are you reporting this review?",
    "mod.reason.offensive": "Offensive or inappropriate", "mod.reason.spam": "Spam or advertising",
    "mod.reason.wrong": "Incorrect information", "mod.reason.other": "Other",
    "mod.note": "Note (optional)", "mod.send": "Send report", "mod.reportFailed": "Couldn't report: {e}",
    "mod.reports": "Reports ({n})", "mod.reportsTitle": "Reported reviews",
    "mod.noReports": "No open reports. All clean in the kingdom.",
    "mod.reportCount": "reported {n}×", "mod.byUser": "by {u}", "mod.noComment": "(no comment)",
    "mod.dismiss": "Dismiss reports", "mod.deleteReview": "Delete review", "mod.show": "Show on map", "mod.admin": "Admin",
    "hist.recent": "Last 3 months", "hist.before": "before", "hist.better": "better", "hist.worse": "worse", "hist.same": "unchanged",
    "hist.again": "Rate again", "hist.wait": "Your last review is from {d}. You can rate again from {next}.",
    "hist.tooSoon": "You can rate this throne again 30 days after your last review at the earliest.",
    "acc.rename": "Change username", "acc.newName": "New username", "acc.renameSave": "Save",
    "acc.renameHint": "3–30 characters, no @. Your username is shown publicly on your reviews.",
    "acc.renamed": "Saved. You are now {u}.", "acc.err.taken": "That username is already taken.",
    "acc.err.length": "Your username must be 3 to 30 characters long.", "acc.err.at": "Your username must not contain @.",
    "acc.err.other": "Couldn't change it: {e}",
    "link.confirmTitle": "Confirm your email address", "link.go": "Continue",
    "link.text": "Tap “Continue” to proceed. (This extra step protects your link from automatic link checkers used by some email programs.)",
    "link.confirmed": "Your email address is confirmed. Welcome to the royal court!",
    "link.invalidTitle": "Invalid link", "link.newLink": "Request a new link",
    "link.invalid": "This link has expired or has already been used. Just request a new one.",
    "f.title": "Filters", "f.free": "Free", "f.wheelchair": "Accessible", "f.changing": "Baby changing",
    "f.good": "4 stars and up", "f.rated": "Rated only", "f.apply": "Apply", "f.reset": "Reset all",
    "f.family": "Family-friendly", "f.open": "Open now",
    "pw.show": "Show password", "pw.hide": "Hide password",
    "share.btn": "📤 Share", "share.text": "Found a throne: {name} 🚽 – via Rate My Throne", "share.textRated": "This throne scores {s} out of 5 👑: {name} – via Rate My Throne",
    "share.whatsapp": "WhatsApp", "share.copy": "Copy link", "share.copied": "Link copied ✓",
    "adm.pCity": "Cities", "adm.topCities": "Most viewed city pages (30 days)", "adm.noCities": "No city page views counted yet.",
    "toc.title": "Contents", "h.toc.how": "How it works", "h.toc.tow": "Throne of the week", "h.toc.comm": "Why community?", "h.toc.plan": "Plan ahead", "h.toc.join": "Join", "h.toc.faq": "FAQ",
    "h.toc.kl": "Klodwig", "h.kl.eyebrow": "Our mascot", "h.kl.title": "Allow me to introduce: Klodwig the First",
    "h.kl.text": "Ruler of all thrones. Klodwig tests, marvels and issues royal decrees – in short videos for everyone who has to go while out and about.",
    "h.kl.yt": "▶️ Klodwig's World on YouTube", "h.kl.ig": "📸 Instagram", "h.kl.alt": "Klodwig the First, the Rate My Throne mascot: a crown with a face in a toilet seat",
    "rank.btn": "Rankings", "rank.title": "🏆 Rankings", "rank.tab.gold": "✨ Golden thrones", "rank.tab.court": "👑 Royal court",
    "rank.gold.explain": "The best-rated thrones in the visible map area. Only toilets with at least 3 reviews count – so no single lucky hit gets crowned. Tip: move the map, then open again.",
    "rank.gold.empty": "No throne here has 3 reviews yet. Rate the toilets around you – maybe you'll crown the first golden throne!",
    "rank.gold.zoom": "Zoom in a little and we'll show you the ranking for this area.",
    "rank.court.explain": "Who wrote the most reviews this month. Every review counts – including a new one after 30 days. On the 1st of each month the race starts again.",
    "rank.court.empty": "Nobody has reviewed anything this month yet. The crown is up for grabs!",
    "rank.error": "The ranking couldn't be loaded right now.",
    "rank.reviews": "{n} reviews", "rank.reviews1": "1 review",
    "rank.titles.title": "Titles – how to rise through the ranks",
    "rank.titles.explain": "Every review moves you up in the royal court. Your title appears next to your username on every review.",
    "rank.t1": "Squire", "rank.t2": "Knight of the Throne", "rank.t3": "Keeper of the Castle", "rank.t4": "Duke·Duchess of Hygiene", "rank.t5": "Majesty",
    "rank.from": "from {n}", "rank.mine": "Your rank",
    "rank.progress": "{n} reviews – {k} more to “{next}”", "rank.max": "{n} reviews – highest rank reached! 👑",
    "rank.none": "No reviews yet – your first one makes you “🪣 Squire”.",
    "h.tow.eyebrow": "👑 Throne of the week · week {w}", "h.tow.count": "/ 5 · {n} reviews this week", "h.tow.count1": "/ 5 · 1 review this week",
    "h.tow.go": "Show on the map", "h.tow.emptyTitle": "This week the throne stays empty",
    "h.tow.empty": "Be the first to review and place the crown – the best throne of the week shows up here.",
    "h.tow.explain": "The toilet with the best average from this week's reviews (Monday to Sunday) gets the crown.",
    "h.faq.q7": "What do throne of the week, golden thrones and titles mean?",
    "h.faq.a7": "Throne of the week: the best-rated toilet of the current week. Golden thrones (🏆 on the map): the best toilets in the area you're looking at – only with at least 3 reviews. Royal court: who reviewed the most this month. You earn titles for your reviews: 🪣 Squire from 1, ⚔️ Knight of the Throne from 5, 🏰 Keeper of the Castle from 15, 🎖️ Duke·Duchess of Hygiene from 30, 👑 Majesty from 60.",
    "m.chip.openNow": "🟢 Open now", "m.chip.closedNow": "🔴 Closed now",
    "f.hint": "With “Open now”, “Free”, “Accessible” and “Baby changing”, toilets without this information stay visible – their details say “not specified yet”. “Family-friendly” only shows thrones rated as such in reviews.",
    "m.chip.family": "👪 Family-friendly",
    "live.checked": "Last checked {ago}", "live.never": "Never checked – be the first!", "live.ask": "How is it right now?",
    "live.k.ok": "✅ All good", "live.k.no_paper": "🧻 No paper", "live.k.dirty": "🤢 Dirty", "live.k.closed": "🔒 Closed", "live.k.broken": "🛠️ Out of order",
    "live.votes": "👍 {up} · 👎 {down} in the last 48 h", "live.voteHint": "Here right now?", "live.loginMore": "With an account you can report details, e.g. “no paper”.",
    "live.votedAlready": "Thanks – you already voted here today.", "live.thanks": "Thanks for your report!",
    "live.tooSoon": "You reported this throne recently. You can report again after an hour.", "live.failed": "Couldn't report: {e}",
    "ago.now": "just now", "ago.min": "{n} min ago", "ago.h": "{n} h ago", "ago.d1": "1 day ago", "ago.d": "{n} days ago",
    "crit.hint": "Only tap what you noticed – the rest doesn't count.", "crit.title": "What was there?", "crit.kidsTitle": "With kids", "crit.of": "{k} of {n}",
    "crit.paper": "Paper", "crit.soap": "Soap", "crit.dryer": "Hand drying", "crit.smell_ok": "Smells okay", "crit.lock_ok": "Lock works",
    "crit.stroller": "Room for a pram", "crit.kids_seat": "Child seat", "crit.family": "Family-friendly",
    "m.chip.free": "Free", "m.chip.unknown": "not specified yet", "m.chip.limited": "limited",
    "m.info.toiletsFiltered": "in the map area, filtered",
    "adm.stats": "Statistics", "adm.statsTitle": "Page views", "adm.today": "Today", "adm.week": "Last 7 days", "adm.month": "Last 30 days", "adm.total": "Total",
    "adm.pHome": "Home", "adm.pMap": "Map", "adm.noData": "No views counted yet.",
    "adm.statsHint": "Views of the home page and the map are counted – without cookies and without any data about the person. Reloads count, known search engine bots don't. Days in UTC.",
    "adm.users": "Users", "adm.usersTitle": "Registered users", "adm.summary": "{n} accounts, {c} confirmed",
    "adm.since": "since {d}", "adm.last": "last sign-in {d}", "adm.never": "never signed in", "adm.unconfirmed": "email unconfirmed",
    "adm.counts": "{r} reviews · {t} toilets added", "adm.noName": "(no name)", "adm.failed": "Couldn't load: {e}",
    "s.btn": "Search place", "s.title": "Search for a place", "s.placeholder": "Address, town or landmark", "s.go": "Search",
    "s.hint": "Plan your toilet break ahead: pick a place – “Find the nearest throne” then searches from there instead of your location.",
    "s.searching": "Searching …", "s.none": "Nothing found. Try another spelling or town and street.",
    "s.failed": "Search failed: {e}", "s.clear": "Remove searched place", "s.credit": "Place search: Nominatim · © OpenStreetMap contributors",
    "m.info.fromPlan": "from the searched place, approx. {min} min walk", "m.detail.awayPlan": "{d} from the searched place · approx. {min} min walk · ",
    "toilet.delete": "Delete toilet", "toilet.deleteSure": "Really delete? Its reviews will be deleted too.",
    "toilet.deleteYes": "Yes, delete", "toilet.deleted": "Toilet deleted.",
    "toilet.notAllowed": "Others have already reviewed this toilet. Only an admin can delete it now.",
    "toilet.deleteFailed": "Couldn't delete: {e}",

    "h.title": "Find & rate a public toilet near you – Rate My Throne",
    "h.description": "Find the nearest public toilet – free, with baby changing or wheelchair accessible, with opening hours and honest reviews.",
    "h.nav.how": "How it works", "h.nav.join": "Sign in", "h.nav.map": "Open map",
    "h.h1": "You gotta go.<br><em>We know where.</em>",
    "h.lead": "Public toilets near you – with ratings, opening hours and baby changing.",
    "h.cta.map": "Open the map", "h.cta.mapSub": "Toilets near you", "h.cta.mapAria": "Open the map with toilets near you", "h.cta.join": "Join for free and rate",
    "h.stat.reviews": "reviews", "h.stat.members": "members of the royal court", "h.stat.toilets": "newly discovered thrones",
    "h.stat.all": "toilets on the map", "h.stat.free": "of them free", "h.stat.changing": "with baby changing",
    "h.court.title": "The royal court is growing 👑", "h.court.new": "Every review helps the next person in a hurry. Rate My Throne is brand new – be one of the first.",
    "h.court.text": "Every review helps the next person in a hurry. Here’s what the court has achieved so far:", "h.court.go": "Join now →",
    "h.film.aria": "Promo film: how Rate My Throne works",
    "h.explain.aria": "Explainer video: how ratings work", "h.explain.caption": "How ratings work – in 54 seconds.",
    "h.how.eyebrow": "How it works", "h.how.title": "Three steps. No panic.",
    "h.step1.title": "Find",
    "h.step1.text": "Open the map, hit “Find the nearest throne”. You instantly see how far it is, whether it's open – and whether it's green (paradise), yellow (meh) or red (better hold it).",
    "h.step2.title": "Go",
    "h.step2.text": "One tap and Google Maps guides you there. Free, accessible, baby changing? You'll know before you touch the handle.",
    "h.step3.title": "Rate & report",
    "h.step3.text": "Stars for cleanliness, supplies and accessibility – or quickly report how it is right now: no paper, closed, all good. The next person in need will love you for it.",
    "h.comm.eyebrow": "Why community?",
    "h.comm.title": "The map knows where. You know what's behind the door.",
    "h.comm.lead": "OpenStreetMap tells us where toilets are. Whether there's paper, whether it's clean, or whether the door has been jammed for weeks – only the person who was just there knows. Every review saves someone's day.",
    "h.comm.c1.title": "Honest scores in three categories",
    "h.comm.c1.text": "Cleanliness, supplies, accessibility – not one number that tells you nothing.",
    "h.comm.c2.title": "How is it right now? Live, not last year",
    "h.comm.c2.text": "Short reports from the last 48 hours and thumbs up/down – even without an account. So you know whether there's paper now, not just how it was a year ago.",
    "h.comm.c3.title": "Add missing thrones",
    "h.comm.c3.text": "Know a hidden gem that's not on the map yet? One tap and everyone benefits.",
    "h.sample.tag": "Example", "h.sample.name": "Central Station WC, Level −1",
    "h.sample.count": "/ 5 · 12 reviews",
    "h.sample.chip1": "Accessible", "h.sample.chip2": "Baby changing", "h.sample.open": "🟢 Open now",
    "h.sample.live": "<b>Latest report:</b> ✅ All good · 👍 5 👎 0",
    "h.sample.quote": "“Well signposted, freshly cleaned, soap available. Costs €1, worth every cent.”",
    "h.sample.cite": "Example review", "h.sample.aria": "Example of a review",
    "h.plan.eyebrow": "Plan ahead", "h.plan.title": "Toilet break? Plan it before it's urgent.",
    "h.plan.lead": "Trip to the zoo, weekend in the old town, hiking day with the kids: pick your destination at home and see which thrones await you there – instead of searching in an emergency.",
    "h.plan.c1.title": "Place search", "h.plan.c1.text": "Enter an address, town or landmark – “Find the nearest throne” then searches from there instead of your location.",
    "h.plan.c2.title": "Filters for what you need", "h.plan.c2.text": "Open now, free, accessible, with baby changing or only thrones with 4 stars and up – in one tap.",
    "h.plan.c3.title": "Perfect with kids", "h.plan.c3.text": "Changing table, room for the pram, child seat: thrones with the 👪 badge have been checked by parents. Route planned, relaxed day out – when it's urgent, you already know where to go.",
    "h.plan.cta": "Search a place", "h.plan.aria": "Example of a place search with filters",
    "h.plan.demoQuery": "Zoo, main entrance", "h.plan.demoF1": "Baby changing", "h.plan.demoF2": "Free", "h.plan.demoF3": "4 stars and up",
    "h.plan.demoName": "WC at the playground", "h.plan.demoInfo": "Baby changing · free · 8 reviews", "h.plan.demoDist": "120 m",
    "h.join.eyebrow": "Join in", "h.join.title": "Join the royal court",
    "h.join.lead": "Searching works without an account. To rate and add thrones you only need an email, a username and a password. Free. No subscription. No crown required.",
    "h.join.hint": "Password at least 8 characters, username without @. Your username is shown on your reviews, your email address is not.",
    "h.join.confirm": "Almost there: confirm your email address via the link we just sent you.",
    "h.join.signedIn": "Signed in as <strong>{u}</strong>.",
    "h.faq.eyebrow": "FAQ", "h.faq.title": "What you want to know",
    "h.faq.q1": "Does it cost anything?", "h.faq.a1": "No. Peeing sometimes costs money – we don't.",
    "h.faq.q2": "Where do the toilets on the map come from?", "h.faq.a2": "Locations come from OpenStreetMap, a free world map maintained by volunteers. On top of that come thrones our community adds itself.",
    "h.faq.q3": "Do I need an account?", "h.faq.a3": "Not for searching, filtering and planning. For rating and adding, yes – so there's a real person behind every review. You can rate the same throne again after 30 days at the earliest, which keeps the scores fair.",
    "h.faq.q4": "Which cities does it work in?", "h.faq.a4": "Anywhere OpenStreetMap knows public toilets – that's a lot of cities worldwide. Reviews exist wherever our community has already been – every new review makes the map better for everyone. Missing a throne? Add it yourself with one tap.",
    "h.faq.q6": "How do I know whether a toilet is open and usable right now?", "h.faq.a6": "Where opening hours are known, we show “Open now” or “Closed now” – and the filter hides closed ones. What's happening right now (no paper, broken, all good) is reported live by visitors; reports stay visible for 48 hours.",
    "h.faq.q5": "Do I have to share my location?", "h.faq.a5": "No. You only need it to find the nearest throne from where you are – otherwise just search for a place. Your location is used in your browser only and never stored.",
    "h.footer.osm": "Map data © <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener\">OpenStreetMap</a> contributors",
    "h.footer.map": "Map", "h.footer.cities": "Toilets by city", "h.footer.insta": "📸 Instagram", "h.footer.yt": "▶️ YouTube", "h.footer.imprint": "Legal notice", "h.footer.privacy": "Privacy policy", "h.footer.soon": "Coming before the official launch",

    "m.title": "Toilet map · Rate My Throne",
    "m.osmCredit": "OpenStreetMap contributors",
    "m.info.aria": "Overview of the visible map area", "m.info.heading": "Around here",
    "m.info.toilets": "Toilets", "m.info.toiletsNote": "in the visible map area",
    "m.info.avg": "Avg. rating", "m.info.noReviews": "no reviews yet", "m.info.ratedOf": "{n} of {m} rated",
    "m.info.nearest": "Nearest", "m.info.fromCenter": "from the map centre", "m.info.fromYou": "from your location, approx. {min} min walk", "m.info.noneLoaded": "none loaded",
    "m.btn.nearest": "Find the nearest throne", "m.fab.add": "Add a toilet", "m.fab.locate": "Go to my location",
    "m.ad": "Advertisement · ad space (placeholder)",
    "m.status.zoom": "Zoom in to load toilets",
    "m.status.importing": "This area is new to us – fetching toilets from OpenStreetMap. The first time can take up to a minute …",
    "m.status.importBusy": "This area is being imported right now. Trying again shortly …", "m.status.loading": "Loading thrones …",
    "m.status.partial": "Some data failed to load: {e}", "m.status.locating": "Finding your location …",
    "m.status.searching": "Looking for the nearest throne …", "m.status.fallback": "No location – searching from the map centre",
    "m.status.none": "No throne anywhere near. Zoom out a bit and try again.",
    "m.status.tapMap": "Tap the map where the toilet is",
    "m.err.noGeo": "Your browser doesn't support location.",
    "m.err.geo": "Location unavailable. Please allow location access in your browser.",
    "m.err.osm": "Toilet data", "m.err.own": "Community toilets", "m.err.reviews": "Reviews",
    "m.toilet.default": "Public toilet", "m.toilet.by": "Rate My Throne (by {u})", "m.toilet.community": "Rate My Throne (community)",
    "m.detail.away": "{d} away · approx. {min} min walk · ", "m.detail.source": "Source: {s}", "m.detail.hours": " · Opening hours: {h}",
    "m.chip.fee": "Paid", "m.chip.wheelchair": "Wheelchair accessible", "m.chip.changing": "Baby changing",
    "m.detail.noReviews": "No reviews yet. Be the first to rate this throne.",
    "m.detail.count1": "1 review", "m.detail.countN": "{n} reviews",
    "m.detail.route": "Route in Google Maps", "m.detail.loginToRate": "Sign in to rate",
    "m.detail.already": "You've already rated this throne.", "m.detail.rate": "Rate",
    "m.review.free": "free", "m.review.barrierfree": "accessible", "m.review.changing": "baby changing",
    "m.rate.title": "Rate {name}", "m.rate.star": "{cat}: {n} of 5",
    "m.rate.free": "free", "m.rate.barrierfree": "accessible", "m.rate.changing": "baby changing available",
    "m.rate.comment": "Comment (optional)", "m.rate.placeholder": "Throne or crime scene?",
    "m.rate.save": "Save review", "m.rate.missing": "Please rate all three categories.",
    "m.rate.failed": "Couldn't save: {e}",
    "m.user.hello": "Hi {u}",
    "m.add.title": "New throne", "m.add.name": "Name or description", "m.add.placeholder": "e.g. station toilets, lower level",
    "m.add.fee": "paid", "m.add.wheel": "wheelchair accessible", "m.add.changing": "baby changing", "m.add.save": "Save toilet"
  }
};

const LANG = (() => {
  try {
    // Sprache aus ?lang=… oder aus #lang=… (Karten-Links nutzen #, damit Google keine eigene englische Kartenadresse sieht)
    const q = new URLSearchParams(location.search).get("lang") || new URLSearchParams(location.hash.slice(1)).get("lang");
    if (q && I18N[q]) { localStorage.setItem("rmt-lang", q); return q; }
    const saved = localStorage.getItem("rmt-lang");
    if (saved && I18N[saved]) return saved;
  } catch {}
  return (navigator.language || "").toLowerCase().startsWith("de") ? "de" : "en";
})();
const LOCALE = LANG === "de" ? "de-DE" : "en-GB";

// Für Suchmaschinen: kanonische Adresse dieser Sprachfassung (?lang=de/en), ohne Sprachangabe die Standardadresse
try {
  const q = new URLSearchParams(location.search).get("lang");
  // Steht im Seitencode schon eine feste Angabe (karte.html), NICHT verändern: Google ignoriert sonst beide Angaben.
  if (!document.querySelector('link[rel="canonical"]')) {
    const link = document.head.appendChild(Object.assign(document.createElement("link"), { rel: "canonical" }));
    link.href = "https://www.rate-my-throne.com" + location.pathname.replace(/index\.html$/, "") + (q && I18N[q] ? "?lang=" + q : "");
  }
} catch {}

// Text holen; {name}-Platzhalter werden ersetzt
function t(key, vars = {}) {
  const s = I18N[LANG][key] ?? I18N.de[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}
const fmtNum = (n, digits = 0) => new Intl.NumberFormat(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);

// Füllt data-i18n (Inhalt), data-i18n-aria, data-i18n-title, data-i18n-placeholder
function applyI18n(root = document) {
  document.documentElement.lang = LANG;
  root.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  for (const attr of ["aria-label", "title", "placeholder", "content", "alt"]) {
    const key = "i18n" + attr.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
    root.querySelectorAll(`[data-${"i18n-" + attr}]`).forEach(el => el.setAttribute(attr, t(el.dataset[key])));
  }
  root.querySelectorAll("[data-lang-switch]").forEach(a => {
    const other = LANG === "de" ? "en" : "de";
    a.href = "?lang=" + other + location.hash;
    a.textContent = t("lang.other");
    a.setAttribute("aria-label", t("lang.switch"));
    a.lang = other;
  });
}

// Passwortfelder: Augen-Knopf zum Anzeigen/Verbergen – gilt automatisch für alle Seiten und auch für später eingeblendete Formulare
(() => {
  const css = document.createElement("style");
  css.textContent = ".pw-wrap{position:relative;display:block}.pw-wrap>input{width:100%;box-sizing:border-box;padding-right:46px}" +
    ".pw-eye{position:absolute;right:4px;top:50%;transform:translateY(-50%);border:none;background:transparent;font-size:18px;line-height:1;cursor:pointer;padding:8px;border-radius:8px}" +
    ".pw-eye:focus-visible{outline:2px solid currentColor}";
  document.head.appendChild(css);
  function attach(input) {
    if (input.dataset.pwToggle) return;
    input.dataset.pwToggle = "1";
    const wrap = document.createElement("span");
    wrap.className = "pw-wrap";
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pw-eye";
    const set = show => {
      input.type = show ? "text" : "password";
      btn.textContent = show ? "🙈" : "👁";
      btn.setAttribute("aria-label", t(show ? "pw.hide" : "pw.show"));
      btn.title = t(show ? "pw.hide" : "pw.show");
      btn.setAttribute("aria-pressed", String(show));
    };
    btn.onclick = () => { const pos = input.selectionStart; set(input.type === "password"); input.focus(); try { input.setSelectionRange(pos, pos); } catch {} };
    set(false);
    wrap.appendChild(btn);
  }
  const scan = root => root.querySelectorAll?.('input[type="password"]').forEach(attach);
  scan(document);
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.matches?.('input[type="password"]')) attach(n); else scan(n);
  }))).observe(document.body, { childList: true, subtree: true });
})();
