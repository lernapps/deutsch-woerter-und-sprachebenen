---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Auftrag: lernapps/apps#1482 (E07 im Epic #488). Es gelten die Gemeinsamen Regeln des Epics samt Nachträgen.

## Curriculum

Deutsch als Muttersprache, Gymnasium, Richtstufe 5-6. Orientierung: Lernlandkarte Deutsch (Strang `deutsch/sprache`),
KMK-Bildungsstandards Deutsch ESA/MSA (2022), `.vibe/research-deutsch.md` in lernapps/apps. Keine Klassenstufe in
Titeln und Texten.

## Competencies

Kapitel und Seiten (Ich-Sätze wie in der Karte):

- `muendlich` – `muendlich-und-schriftlich`: `merkmale`, `regler`
- `ebenen` – `standard-und-bildungssprache`: `drei-ebenen`, `situation`
- `sprachen` – `sprachen-vergleichen`: `woerter-und-artikel`, `saetze-und-freunde`
- `wortfeld` – `wortfeld-und-synonyme`: `wortfeld`, `langsam-schnell`, `synonym-gegenwort`
- `bedeutungen` – `mehrdeutige-woerter`: `zwei-bedeutungen`, `netz-und-artikel`
- `redewendungen` – `redewendungen`: `woertlich-uebertragen`, `sprichwort`

Reihenfolge in `app.yaml` (nach `requires`): wortfeld, bedeutungen, redewendungen, sprachen, muendlich, ebenen.

## Content structure

Aufbau jeder Seite (Nachtrag 7 der Epic-Regeln, Vorbild Kapitel „Wandel“ in deutsch-sprache-und-wirkung):

1. Erster Textblock ohne Abschnitt: knüpft an die vorige Seite an und sagt an einer Lage aus dem Leben des Kindes, wozu
   es das lernt. Nie „Hier lernst du …“.
2. `einstieg`: ein Fund (Sätze, Nachricht, Bild) und eine Aufgabe, an der das Kind selbst etwas bemerkt.
3. `erklaerung`: eine zusammenhängende Erklärung im Fließtext, die diesen Fund erklärt, höchstens ein Merksatz. Keine
   zweite Box mit demselben Inhalt. `definition` nur für ein neues Fachwort, Tabelle nur, wenn sie das Material ist.
4. `uebung`: begründen und anwenden (warum, was stimmt, verbessern), keine Etiketten-Zuordnung, leicht nach schwer.
5. `offen`: echte Lage mit Adressat und abgedrucktem Material, verlangt mehr als die Übungen davor. Checkliste mit 3
   bis 4 Punkten, die den Inhalt an diesem Material nennen (nicht die Form); Musterlösung erfüllt genau diese Punkte.

Jede Seite: höchstens 350 Wörter Text, mindestens vier Übungen, eine feste Frage als Pflichtübung, `scope`.

## Terminology

Anrede „du“. Fachwörter beim ersten Auftreten erklärt und als `definition` im Glossar. Fachausdrücke nach KMK-Verzeichnis
(Nomen, nicht Substantiv). Begriffe: Wortnetz, Regler, Probe, Ersatzprobe, Wortfeld, Synonym, Gegenwort, Oberbegriff,
Unterbegriff, Alltagssprache, Standardsprache, Bildungssprache. Bildungssprache ist auch Standardsprache; die App sagt
das dem Kind.

## Exercise patterns

- Regler `einordnen` / `fassung` / `reihe` (Komponente `Regler`, Daten `src/data/regler-<polpaar>.yaml`, Polpaare in
  `regler-polpaare.yaml`, Meldungen in `regler-texte*.yaml`). `einordnen` zählt nur, wenn jede Stufe höchstens 1
  danebenliegt und die Reihenfolge untereinander stimmt. `nah: true` fragt Nachbarstufen ab.
- Wortnetz (Komponente `Wortnetz`, Netze in `wortschatz.yaml`, Arten in `verbindungsarten.yaml`): `verbinden`
  (Wortfeld, Synonym/Gegenwort, Ober-/Unterbegriff), `bedeutung`, `einsetzen` (Sätze beim Netz).
  Ein Netz zum Verbinden braucht mindestens fünf passende und vier fremde Wörter; je Satz ein passendes, drei falsche.
- `Sprachvergleich`: geprüfte Aufgaben in `sprachen.yaml` (`markieren` oder `waehlen`, Glosse Wort für Wort).
- `generated` für Redewendungen und Sprichwörter (`redewendungen.yaml`, `redewendung-situationen.yaml`,
  `sprichwoerter.yaml`, `bedeutungssaetze.yaml` mit Signalwort): vier Antworten `a`–`d`, je Ablenker eine eigene
  Meldung, die Stelle der richtigen wechselt.
- Regler, Ergänzungen: Situationen nennen mit `botschaften`, welche Botschaften passen; im Wortfeld nennt die Frage
  das Feld; bei `nah` kommen die Meldungen `nah-2` und `nah-4` aus `regler-texte.yaml`.
- Offene Aufgabe (`open-task`): siehe Aufbau Punkt 5. Eine eigene Sprache oder Familie abzufragen ist immer freiwillig
  und nie Teil der Checkliste.
- Feste Fragen: richtige Option wechselt die Stelle; gleiche Zahl Optionen; Ablenker aus demselben Satz oder Wort.

## Figures

Selbst gezeichnete SVG in `src/images/` (`source: eigene Zeichnung`, `licence: CC0-1.0`), mit `alt` und `caption`;
das Bild verrät keine Lösung.

## Sources

Issue #1482, Lernlandkarte Deutsch, KMK-Bildungsstandards. Jede Bedeutung, Redewendung und Übersetzung an DWDS, Duden
oder einem Wörterbuch der Sprache geprüft. Beispielsätze selbst erfunden (fremdsprachige: siehe unten); keine echten Personen, keine Marken.
- Fremdsprachige Sätze stehen wörtlich bei Tatoeba (mit deutscher Übersetzung), fremde Wörter in den
  Übersetzungstafeln von de.wiktionary.org. Neue Sätze nur, wenn du sie so belegen kannst.
- Jeder Ablenker steht für einen Denkfehler, hat den Bau der Lösung und ungefähr ihre Länge.

## Adding a chapter or round

Ordner mit `chapter.yaml` und Seiten anlegen, in `src/app.yaml` unter `chapters` eintragen, Wörter in
`src/data/wortschatz.yaml` oder Botschaften in der Regler-Datei ergänzen, `npx --no -- lernapps check`, committen.

## Rules learned from mistakes

- Eine Erklärung oder Tabelle darf den Beispielsatz einer Übung nicht vorwegnehmen.

- Wortnetze und Lückensätze: kein strittiges Wort (etwa „stolpern“ als Fortbewegung), Fremde eindeutig fremd.
- Kein Ablenker darf auch richtig sein; jede Rückmeldung nennt einen Grund, der stimmt.
- Die Länge darf die richtige Antwort nicht verraten: falsche Antworten ähnlich lang, ohne „alle“ und „jede“.
- Reihenfolgen auf dem Regler nur mit Wörtern, deren Abstand ein Kind erklären kann (nicht „zockeln“ und „tuckern“).
- Stufen und Merkmale: Was die Stufentabelle verspricht, muss jede Fassung der Stufe zeigen.
- Tabellen höchstens so breit, dass sie bei 360 px nicht seitlich rollen.
- Nach Änderungen an Daten eines Netzes die `examples` der Blöcke neu aus `solution(generate(1, props))` bestimmen.

Selbsteinschätzung: Jedes Kapitel hat in `chapter.yaml` `selfAssessment` mit 4 bis 6 Übungen (2 oder 3 je Seite). Bei einer neuen oder umbenannten Seite oder Übung dort mitpflegen (Skill `lernapps-explainer-self-assessment`).
