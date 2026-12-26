---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-25. Explore, Plan, Code, Commit.*

## Goal

Jede der 13 Seiten sagt, wozu man ihren Inhalt braucht, hat eine zusammenhängende Erklärung statt mehrerer Boxen und endet mit einer offenen Aufgabe, deren Checkliste den Inhalt prüft (Nachtrag 7).

## Key decisions

- Alle 13 Seiten werden umgebaut: keine knüpft an die vorige an, fast alle reihen Boxen mit gleichem Inhalt.
- Kein neuer Baustein, keine neue Komponente, keine neuen Seiten. Seiten-Ids und Übungs-Ids der Selbsteinschätzung bleiben.
- Branch `ueberarbeitung` statt `increment/02-…`, wie im Auftrag.
- Den Merge nach `main` macht der Orchestrator; die Veröffentlichungs-Schritte hier entfallen.
- Seite sprachen/saetze-und-freunde: Der Satz in einer eigenen Sprache ist freiwillig; die Checkliste geht auch ohne ihn auf (Orchestrator).
- Seite sprachen/woerter-und-artikel: Lucía denkt klug und zieht nur eine falsche Analogie (Orchestrator).
- Ich schreibe alle Seiten selbst, ohne Sub-Agenten je Kapitel: Ton und roter Faden sollen gleich sein.

## Notes

**Auftrag:** Gemeinsame Regeln des Epics mit Nachtrag 7 (Spiegel `docs/konzepte/epic/regeln.md`), Issue #1482. Vorbild: Kapitel `wandel` in deutsch-sprache-und-wirkung, Branch `work`.

**Bestand (13 Seiten gelesen):** Kein erster Absatz mit Anschluss und Wozu. Erklärungen als Kette aus Definition, Tabelle, Beispiel und „Merke“ mit gleichem Inhalt. Zuordnungen von Etiketten statt Begründen. Offene Aufgaben ohne Adressat oder Material, Checklisten prüfen meist die Form. Falsche-Freunde-Tabelle doppelt zum „Merke“.

**Didaktik:** wie bisher (Fund, dann Erklärung, Üben, offene Aufgabe). Umfang und Fakten bleiben; neue Beispieltexte sind ausgedacht.

**Lerner- und Fach-Check (Code):** behoben: Erklärungen, die Lösungen vorwegnahmen, offene Aufgaben, die dem Einstieg glichen, Glosse, die das Verb verriet, Signalwort-Ablenker aus Funktionswörtern, falsche Aussage zum Türkischen. Offen: Der Regler wertet eine Stufe daneben als richtig (in der ersten Fassung so entschieden); die Rückmeldung bei Richtig/Falsch-Fragen ist allgemein (Laufzeit); Aufgaben zu falschen Freunden fragen die Tabelle ab.

**Quellen:** die bisherigen (DWDS, Wiktionary, Karte, KMK-Bildungsstandards). Neue Wörter in Aufgaben (etwa „stapfen“, „Muttern“) prüfe ich beim Bau an DWDS; ungeprüft bis dahin.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] (skipped: Vorlage unverändert (gleiche Version), keine neue Fähigkeit nötig) Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator für den Creator: Ja zu Recherche und Plan. Die 13 Lagen sind konkret. Bei 9 ist der eigene Satz in einer bekannten Sprache freiwillig, die Checkliste muss auch ohne ihn erfüllbar sein, kein Kind soll seine Familiensprache nennen müssen. Bei 8 bleibt Lucía die Kluge, die nur eine falsche Analogie zieht. Weiter bis Fertig ohne Zwischenstopp.

### Answers

- Umfang: „Überarbeite ‚Wörter und Sprachebenen‘ … nach Nachtrag 7 der gemeinsamen Regeln.“ (Auftrag)
- Anlass (Creator, Nachtrag 7): „Ich verstehe den Aufbau vieler Kapitel nicht, es wird wenig hergeleitet, warum man etwas lernt. Dafür werden viele Boxen aneinandergereiht, deren Zusammenhang sich mir nicht immer erschließt.“
- Offene Aufgaben: „sie sind wiederum zu unkonkret.“

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] (skipped: keine neuen Bausteine; die Code-Aufgaben trage ich je Kapitel ein) Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator für den Creator: Ja zu Recherche und Plan. Weiter bis Fertig ohne Zwischenstopp.

### Content method

Jede Seite: Absatz mit Anschluss und Wozu, Einstieg mit Fund, eine Erklärung im Fließtext mit höchstens einem Merksatz (Definitionskarten nur für neue Fachwörter), Üben mit Begründen, offene Aufgabe mit Adressat und Material, Checkliste zum Inhalt und Musterlösung. Muster der Übungen und Komponenten wie im Inhaltsleitfaden.

| Seite | Fund | Offene Aufgabe (Adressat, Material) |
|---|---|---|
| wortfeld/wortfeld | dreimal dasselbe Wort, andere Wörter drängen sich auf | Ben: seine Wortliste zu „lachen“ prüfen (Witz, kitzeln raus, mit Grund) |
| wortfeld/langsam-schnell | „Die Feuerwehr schlendert“ | Schülerzeitung: dreimal „gingen“ ersetzen, passend zu Notizen (Matsch, müde, Bus fährt ab) |
| wortfeld/synonym-gegenwort | ein Tausch kehrt den Satz um | Ole: „feiger Hund“ statt „mutiger Dackel“ beurteilen und verbessern |
| bedeutungen/zwei-bedeutungen | Oma auf der Bank | Mia: was Papa mit „die Maus ist kaputt“ meint |
| bedeutungen/netz-und-artikel | „Mein Kiefer“ oder „meine Kiefer“ | Toms Plakat: Banken, Mütter, „unter dem Kiefer“ verbessern und erklären |
| redewendungen/woertlich-uebertragen | Tomaten-Bild | Ada versteht „Daumen drücken“ und „Tomaten auf den Augen“ wörtlich |
| redewendungen/sprichwort | zwei Sätze mit „gestern“ | Jan will nach dem ersten Sturz aufgeben |
| sprachen/woerter-und-artikel | Nacht in sechs Sprachen | Lucía folgert „der Sonne“ aus „el sol“ |
| sprachen/saetze-und-freunde | „gift“ | Max’ Übersetzung verbessern; eigener Satz in einer Sprache, die man kennt |
| muendlich/merkmale | zwei Nachrichten vom Hamster | Emils Interview für die Schülerzeitung umschreiben und begründen |
| muendlich/regler | getippt und doch wie geredet | Freundin verwechselt Medium und Bau (Nachricht, Bahnhofsansage) |
| ebenen/drei-ebenen | Drache und Brokkoli | Jonas’ Versuchsprotokoll in Standardsprache |
| ebenen/situation | drei Fassungen, eine Schulleitung | kaputtes Fenster: Freund und Hausmeisterin, geschwollene Fassung beurteilen |

Etiketten-Zuordnungen (`paare`, `artikel-bedeutung`, `artikel-zuordnen`, `medium-bau`, `ebene-situation`) werden Fragen nach dem Grund.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch ueberarbeitung wie im Auftrag, schon angelegt) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel wortfeld: drei Seiten nach Nachtrag 7 umbauen.
- [x] Kapitel bedeutungen: zwei Seiten.
- [x] Kapitel redewendungen: zwei Seiten.
- [x] Kapitel sprachen: zwei Seiten.
- [x] Kapitel muendlich: zwei Seiten.
- [x] Kapitel ebenen: zwei Seiten, Startseitentext in app.yaml.
<!-- tasks: slices (6 added): one per competency, as written in Plan -->
- [x] (skipped: kein neues Muster, Lerner-Check über alle Kapitel folgt) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: Lerner-Check läuft als nächster Schritt) Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] Lerner-Check und Fach-Check über alle geänderten Seiten (ersetzt die versehentlich übersprungene Aufgabe); Funde beheben.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Auftrag des Orchestrators (kein eigenes Ja zu einer Musterseite): Nach meinem Ja baust du ohne weiteren Zwischenstopp bis Fertig.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Übungs-Ids der Selbsteinschätzung unverändert, der Check baut sie) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Orchestrator für den Creator: Gemergt (PR #3). Stehendes Ja des Creators: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Katalog-Eintrag macht der Orchestrator; Titel, Kapitel und Klassenstufen unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Nie auf main pushen (Auftrag): der Plan geht über einen kleinen PR nach main) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Recherche, Plan, Musterseite und Veröffentlichung abgehakt (Antworten vom Orchestrator an Stelle des Creators).
Veröffentlicht: PR 3 vom Orchestrator gemergt, Lauf `Pages` grün, neuer Inhalt unter der Adresse bestätigt.

### Creator turns after the plan

0 direkte Nachrichten des Creators. Vom Orchestrator: Ja zu Recherche und Plan, eine Nacharbeit (Ablenker, Quellen der
fremdsprachigen Sätze), Meldung des Merges.

### Where I had to guess

- Das Ja des Orchestrators („weiter bis Fertig“) gilt auch für die Musterseite.
- Branch `ueberarbeitung` statt `increment/02-…`.
- Nach den Korrekturen aus Abschlussprüfung und Nacharbeit habe ich Lerner- und Fach-Check nicht wiederholt, nur die
  automatischen Prüfungen.

### Offen

- Der Regler wertet eine Stufe daneben als richtig; die Rückmeldung bei Richtig/Falsch ist allgemein (beides
  Komponente bzw. Laufzeit).
- Die Übungen zu ähnlichen Wörtern lassen sich durch Buchstabenvergleich lösen.
- Tastatur und Screenreader nicht getestet.
