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
- `wortfeld` – `wortfeld-und-synonyme`: `wortfeld`, `regler`, `synonym-gegenwort`
- `bedeutungen` – `mehrdeutige-woerter`: `zwei-bedeutungen`, `netz-und-artikel`
- `redewendungen` – `redewendungen`: `woertlich-uebertragen`, `sprichwort`

Reihenfolge in `app.yaml` (nach `requires`): wortfeld, bedeutungen, redewendungen, sprachen, muendlich, ebenen.

## Content structure

Eine Seite: Abschnitte `einstieg` (kleine Aufgabe zuerst), `erklaerung` (Prinzip, Beispiel, Gegenbeispiel, typischer
Fehler), `uebung` (leicht nach schwer), `offen` (offene Aufgabe mit Checkliste und Musterlösung). Jede Seite: höchstens
350 Wörter Text, mindestens vier Übungen, eine feste Frage als Pflichtübung, `scope`.

## Terminology

Anrede „du“. Fachwörter beim ersten Auftreten erklärt und als `definition` im Glossar. Fachausdrücke nach KMK-Verzeichnis
(Nomen, nicht Substantiv). Begriffe: Wortnetz, Regler, Probe, Ersatzprobe, Wortfeld, Synonym, Gegenwort, Oberbegriff,
Unterbegriff, Alltagssprache, Standardsprache, Bildungssprache. Bildungssprache ist auch Standardsprache; die App sagt
das dem Kind.

## Exercise patterns

- Regler `einordnen` / `fassung` / `reihe` (Komponente `Regler`, Daten `src/data/regler-<polpaar>.yaml`).
  `einordnen` zählt nur, wenn jede Stufe höchstens 1 danebenliegt und die Reihenfolge untereinander stimmt.
- Wortnetz `verbinden` / `bedeutung` / `einsetzen` (Kopie von E06, Verbindung `wortfeld` ergänzt).
- `Sprachvergleich`: Wörter in zwei Sprachen markieren oder eine Antwort wählen.
- Offene Aufgabe (`open-task`): eigener Satz oder eigene Fassung, Checkliste, Musterlösung.
- Feste Fragen: richtige Option wechselt die Stelle; gleiche Zahl Optionen; Ablenker aus demselben Satz oder Wort.

## Figures

Selbst gezeichnete SVG in `src/images/` (`source: eigene Zeichnung`, `licence: CC0-1.0`), mit `alt` und `caption`;
das Bild verrät keine Lösung.

## Sources

Issue #1482, Lernlandkarte Deutsch, KMK-Bildungsstandards. Jede Bedeutung, Redewendung und Übersetzung an DWDS, Duden
oder einem Wörterbuch der Sprache geprüft. Nur eigene Beispielsätze; keine echten Personen, keine Marken.

## Adding a chapter or round

Ordner mit `chapter.yaml` und Seiten anlegen, in `src/app.yaml` unter `chapters` eintragen, Wörter in
`src/data/wortschatz.yaml` oder Botschaften in der Regler-Datei ergänzen, `npx --no -- lernapps check`, committen.

## Rules learned from mistakes

None yet.
