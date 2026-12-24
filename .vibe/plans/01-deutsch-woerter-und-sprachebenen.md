---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 11 }
---

# Plan: deutsch-woerter-und-sprachebenen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Kinder ziehen Verbindungen zwischen Wörtern, setzen Wörter in Sätze ein, schieben Äußerungen auf einen Regler und
schreiben Äußerungen um. Sie lernen, wie ein Wort mit anderen Wörtern verbunden ist und ob ein Satz gesprochen,
geschrieben, alltäglich oder gebildet klingt.

## Key decisions

- Archetyp `explainer`, Format 2: Erklärseiten mit Übungen dazwischen; vom Issue #1482 vorgegeben.
- Strang-App `deutsch/sprache`: alle 6 Bausteine liegen dort.
- Ein Kapitel je Baustein, 2 bis 3 Seiten je Kapitel (guess): intensives Üben, kleine Schritte.
- Keine `recap`-Seiten: Die im Issue genannten Wiederholungen (Kapitel 2, 3, 6) wiederholen Bausteine derselben App; die Regeln der Vorlage sehen dafür keine Wiederholungsseite vor. Stattdessen ein kurzer Rückblick im Einstieg der Seite (guess).
- Keine Klassenstufe in Titeln und Texten (Nachtrag 1).
- Selbsteinschätzung in jedem Kapitel, 4 bis 6 Übungen, zusammen 26. Das liegt über den empfohlenen 15 bis 20, damit jede Seite mit 2 Übungen ein Ergebnis bekommen kann (guess).

## Notes

**Strang:** `deutsch/sprache` (Karte `deutsch.json`, abgerufen am 2026-12-23).

**Bausteine je Kapitel** (Reihenfolge nach `requires`; alle Voraussetzungen übt die App selbst):

| Kapitel | Baustein (id) | braucht | Seiten (Entwurf) |
|---|---|---|---|
| 1 Wortfeld | `wortfeld-und-synonyme` | – | Wortfeld · Auf dem Regler · Synonym, Gegenwort, Ober-/Unterbegriff |
| 2 Mehrere Bedeutungen | `mehrdeutige-woerter` | 1 | Eine Form, zwei Bedeutungen · Netz je Bedeutung, Artikel und Mehrzahl, Wortwitz |
| 3 Redewendungen | `redewendungen` | 2 | Wörtlich und übertragen · Redewendung oder Sprichwort |
| 4 Sprachen vergleichen | `sprachen-vergleichen` | – | Ähnliche Wörter und Artikel · Verbstellung, falsche Freunde, eigenes Wort |
| 5 Gesprochen/geschrieben | `muendlich-und-schriftlich` | – | Merkmale · Regler und Umschreiben |
| 6 Sprachebenen | `standard-und-bildungssprache` | 5 | Drei Ebenen · Passend zur Situation, Umschreiben |

**Wie Kinder dahin kommen und welche Fehlvorstellung die Rückmeldung fängt:**

- `wortfeld-und-synonyme`: erst sortieren und ordnen, dann Ersatzprobe im Satz. Fehler: „Synonym heißt gleich“, Gegenwort als Synonym, thematisch Passendes als Feldwort.
- `mehrdeutige-woerter`: das Wort in zwei Sätzen vergleichen, Signalwort suchen. Fehler: die häufigste Bedeutung nehmen, ohne den Satz zu lesen.
- `redewendungen`: wörtliches Bild ansehen, dann Bedeutung im Gebrauch erschließen. Fehler: wörtlich verstehen; Redewendung für Sprichwort halten.
- `sprachen-vergleichen`: Zeilen nebeneinander vergleichen. Fehler: ähnlich aussehend heißt gleiche Bedeutung; jede Sprache baut Sätze wie Deutsch.
- `muendlich-und-schriftlich`: Merkmale an Äußerungen zeigen. Fehler: „geschrieben“ nur am Medium erkennen; nur zwei Fächer statt Stufen.
- `standard-und-bildungssprache`: dieselbe Botschaft auf mehreren Stufen. Fehler: Alltagssprache für falsch halten; lang gleich Bildungssprache.

**Umfang:** drin: Wortfeld, Synonym, Gegenwort, Ober-/Unterbegriff, mehrere Bedeutungen, Redewendungen und Sprichwörter,
Sprachvergleich (Vergleichssprachen Englisch, Französisch, Spanisch, Italienisch, Türkisch; guess, je Zeile am
Wörterbuch geprüft), gesprochen/geschrieben, Alltags-, Standard- und Bildungssprache. Nicht drin: Wortfamilie (E06),
Herkunft und Bedeutungswandel, Register wählen, Jugendsprache (E19), Dialekt und Fachsprache (E26), Metapher und
Vergleich (E16). Sprache der Seiten: nur Deutsch.

**Gemeinsame Komponenten:** `Wortnetz` (K-14) und `Regler` (K-13): laut Beschreibung noch in keiner App, E07 baut
zuerst. `Sprachvergleich`: eigene Komponente. Daten in `src/data/*.yaml`, Texte für Kinder als Props (Nachtrag 3).

**Quellen, geöffnet:** Issue #1482, Überblick #488, Gemeinsame Regeln (Spiegel `docs/konzepte/epic/`), K-13, K-14 und
Mockups, Lernlandkarte `deutsch.json`, `.vibe/research-deutsch.md` (lernapps/apps), KMK-Bildungsstandards Deutsch
ESA/MSA i. d. F. vom 23.06.2022 (heruntergeladen, Stellen zu Standardsprache, Register und Sprachvergleich
gesichtet). Vorbild: `deutsch-wortarten`, Stand PR #7.

**Noch nicht geprüft:** jede Bedeutung, Redewendung, Sprichwort und Übersetzung (beim Bau an DWDS, Duden und je
Sprache einem Wörterbuch); Amtliches Regelwerk nur als erreichbar geprüft, nicht gelesen; die Merkmale von
gesprochener Sprache und Bildungssprache noch ohne eigene Zweitquelle.

**Offen:** Wortfeld-Verbindung im Wortnetz (K-14, offener Punkt 3).

**Prüfungen am Ende von Code:** Kind (Klasse 5-6) und Fach, je ein eigener Prüfer über alle Seiten, danach ein
Fable-Prüfer und eine Nachprüfung der geänderten Seiten. Behoben: unter anderem vertretbare zweite Antworten,
strittige Wörter, Rückmeldungen ohne Grund, Länge als Lösungshinweis, breite Tabellen. Offen: Netze markieren nicht
jedes falsche Wort einzeln; einige Aufgaben bleiben durch Ausschließen lösbar; im Sprachvergleich gibt es kein freies
Feld (stattdessen offene Aufgabe am Seitenende); manche Aufgabenpools sind klein. Nicht geprüft: Tastatur und
Vorleseprogramm, dunkle Darstellung.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator für den Creator: K-13 Regler baust du als erste App. K-14 Wortnetz kopierst du von E06; wortfeld ergänzt du als eigenen Verbindungstyp. Gewählt mit Rahmen oder ➜, nie ✓. Daten nach src/data/*.yaml. Gliederung gut, ohne Wiederholungsseiten. Sprachen EN, FR, ES, IT, TR, dazu Polnisch, Russisch oder Arabisch, wo ein Beispiel passt; offene Aufgabe zum eigenen Wort mit Checkliste ohne Auswertung. Weiter mit dem Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: „Ich weiß, wie ein Wort mit anderen Wörtern verbunden ist, und ich höre, ob ein Satz gesprochen oder geschrieben, alltäglich oder gebildet klingt.“ (Issue #1482)
- Learners: Deutsch als Muttersprache, Richtstufe 5-6, keine Voraussetzungen (Issue #1482)
- Model and focus: Wortnetz und Regler; Vorbild die Apps der Welle 1 (Auftrag)
- Hurdles: „Echte Synonyme sind selten.“ Wörtlich statt übertragen; siehe Issue #1482, je Kapitel „Falsche Antwort“
- Content: ich, aus Quellen, nach Issue #1482
- Amount: alle 6 Bausteine in der ersten Fassung (Issue #1482)
- Languages: „Nur Deutsch.“ (Gemeinsame Regeln 2)
- Look and feel: fixed by the archetype
- Terms: Wortnetz, Regler, Probe, Fachausdrücke der KMK (Regeln 2)
- Finding the app: Synonym, Gegenwort, Wortfeld, mehrdeutige Wörter, Redewendungen, mündlich und schriftlich, Bildungssprache (guess)

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator für den Creator: Ja zum Plan E07, alle drei Entscheidungen auch. Zu Punkt 1: Eine einordnen-Aufgabe zählt nur als richtig, wenn die Reihenfolge der Äußerungen untereinander stimmt. ±1 gilt nur für die absolute Stufe. Weiter mit der Musterseite muendlich/merkmale.

### Content method


**Aufbau:** Strang-App `deutsch/sprache`, Format 2, 6 Kapitel, 13 Seiten, nur Deutsch, `scope` auf jeder Seite (wegen der offenen Aufgaben). Keine `recap`-Seite: Alle Voraussetzungen übt die App selbst.

| Seite (Kapitel/Datei) | Neuer Schritt | Übungen, leicht nach schwer |
|---|---|---|
| wortfeld/wortfeld | Ein Wortfeld sammelt Wörter mit ähnlicher Bedeutung | Netz `verbinden` mit `wortfeld` und `keine` · Fremdes erkennen · eigenes Wortfeld (offen) |
| wortfeld/regler | Die Wörter eines Felds unterscheiden sich | Regler `einordnen` · Regler `reihe` · Merkmal begründen · offen |
| wortfeld/synonym-gegenwort | Ersatzprobe: Synonym, Gegenwort, Ober-/Unterbegriff | Netz `verbinden` · „Ein X ist ein Y“ · Netz `einsetzen` · eigener Satz (offen) |
| bedeutungen/zwei-bedeutungen | Ein Wort, zwei Bedeutungen, der Satz entscheidet | Netz `bedeutung` · Signalwort finden · offen |
| bedeutungen/netz-und-artikel | Jede Bedeutung hat eigene Nachbarn; Artikel und Mehrzahl | Netz `verbinden` mit `andere-bedeutung` · der/die Kiefer (matching) · Wortwitz erklären (offen) |
| redewendungen/woertlich-uebertragen | Wörtlich oder übertragen | Zeichnung · Netz `bedeutung` · Wendung im Satz · offen |
| redewendungen/sprichwort | Sprichwort ist ein fester Satz, Redewendung wird gebeugt | einordnen · Verb beugen (Lücke) · passende Wendung zur Situation · offen |
| sprachen/woerter-und-artikel | Ähnliche Wörter, Artikel und Genus | Sprachvergleich `markieren` · `artikel` · Genus vergleichen · offen |
| sprachen/saetze-und-freunde | Verbstellung, falsche Freunde | Sprachvergleich `verb` · `bedeutung` · Satz bauen · „Wie heißt das Wort in einer Sprache, die du kennst?“ (offen, Checkliste, keine Auswertung) |
| muendlich/merkmale (**Musterseite**) | Merkmale gesprochener und geschriebener Sprache | Merkmale finden · Regler `einordnen` · Regler `fassung` · eine Äußerung umschreiben (offen, Musterlösung) |
| muendlich/regler | Stufen dazwischen: Medium und Merkmale | Regler `reihe` · Fehlschluss „aufgeschrieben heißt geschrieben“ · umschreiben (offen) |
| ebenen/drei-ebenen | Alltags-, Standard-, Bildungssprache | Merkmale · Regler `einordnen` · Regler `reihe` · offen |
| ebenen/situation | Dieselbe Botschaft passt zur Situation (nur unterscheiden) | Regler `fassung` mit Situation als Aufgabentext · Umschreiben in Standardsprache (offen) |

Jede Seite hat mindestens vier Übungen, davon höchstens drei Viertel Auswahlfragen, eine feste Frage als Pflichtübung (Nachtrag 2) und am Ende eine offene Aufgabe mit Checkliste oder Musterlösung. Die Positionen richtiger Optionen wechseln; ein Test und die Vorschau prüfen das (Nachtrag 5).

**Komponenten** (Daten in `src/data/`, Texte als Props):
- `Regler` (K-13, hier zuerst gebaut): waagerechte Leiste, zwei Pole, 5 Stufen als Radiogruppe; Modi `einordnen`, `fassung`, `reihe`, dazu `schalter` (gebaut und getestet, hier nicht geübt). Toleranz ±1; der Generator nimmt in jede `einordnen`-Aufgabe mindestens eine Äußerung von Stufe 1 und eine von Stufe 5, damit „alles Mitte“ nicht besteht. Gewählt: Rahmen und „➜“. Prüft Stufen, nicht die Begründung.
- `Wortnetz` (K-14, von E06 kopiert): ich ergänze den Verbindungstyp `wortfeld` und, falls E06 sie nicht baut, die Modi `bedeutung` und `einsetzen`. Prüft gegen die kuratierte Liste, erfindet nichts.
- `Sprachvergleich` (eigene Komponente, kein Block kann Wörter in zwei Sprachen nebeneinander markieren): Tabelle mit markierbaren Wörtern, eine Frage je Aufgabe, Modi `markieren` und `waehlen`; `reason` zeigt die Stelle in beiden Sprachen nebeneinander.

**Daten:** `wortschatz.yaml` (Format von E06; Stufen der Wortfeld-Wörter darin, nicht doppelt), `regler-langsam-schnell.yaml`, `regler-gesprochen-geschrieben.yaml`, `regler-alltag-bildung.yaml`, `sprachen.yaml`, `meldungen.yaml`. Wortfelder auf dem Regler: „sich fortbewegen“ (schleichen 1, schlendern 2, gehen 3, laufen 4, rennen 5) und „fahren“; jede Karte zeigt ihre Bedeutungsangabe.

**Figuren:** selbst gezeichnete SVG (Tomaten auf den Augen wörtlich; Bank und Schloss je zweimal; Wortnetz-Schema).

**Geschichte:** keine (Issue). Beispielsätze alltagsnah, selten absurd.

**Kapitel ergänzen:** Ordner mit `chapter.yaml` und Seiten anlegen, in `app.yaml` eintragen; neue Wörter in `wortschatz.yaml`, neue Botschaften in die Regler-Datei.

**Engagement je Seite** (Einstieg als Aufgabe vor der Erklärung; Wechsel Ansehen/Tun/Lesen; am Ende sagt die Seite, was jetzt geht): Wortfeld: Fremdwort aussortieren. Regler: „Wer ist zuerst da?“. Synonym: Satz mit zwei Wörtern vergleichen. Zwei Bedeutungen: „Der Pinguin auf der Bank“. Netz: Wortwitz. Wörtlich: Tomaten-Bild. Sprichwort: zwei Sätze vergleichen. Wörter: Nacht in fünf Sprachen. Sätze: „become“. Merkmale: „Äh, das Känguru …“. Regler: vorgelesene Nachricht. Ebenen: Drache und Brokkoli. Situation: Pausenhof und Brief.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite muendlich/merkmale: Komponente Regler (K-13, Modi einordnen, fassung, reihe, schalter) mit Daten gesprochen-geschrieben und Tests; Seite mit Merkmalen, Übungen und offener Aufgabe; Vorschau-PR.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator für den Creator: Ja, die anderen Seiten folgen diesem Muster. In Fassung wählen liegen die Stufen in späteren Runden nebeneinander (2 gegen 3, 4 gegen 5); die Rückmeldung nennt das Merkmal, das den Unterschied macht. In Stufe 5 ersetzt du feine Wörter durch etwas Zeigbares (Fachwörter, Nomen statt Verb).
- [x] Kapitel muendlich fertig: Seite muendlich/regler.
- [x] Kapitel ebenen: Daten alltag-bildung, Seiten drei-ebenen und situation.
- [x] Kapitel sprachen: Komponente Sprachvergleich mit Daten und Tests, zwei Seiten.
- [x] Wortnetz von E06 kopieren (Commit kommt vom Orchestrator), wortfeld, bedeutung und einsetzen ergänzen, wortschatz.yaml, Tests.
- [x] Kapitel wortfeld: drei Seiten inkl. Regler langsam-schnell.
- [x] Kapitel bedeutungen: zwei Seiten.
- [x] Kapitel redewendungen: zwei Seiten, jede Wendung an DWDS oder Duden geprüft.
- [x] Prüfer: Kind der Klasse 5-6 und fachlich, dann Fable-Prüfer (Nachtrag 4); Funde beheben, in den PR schreiben.
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
