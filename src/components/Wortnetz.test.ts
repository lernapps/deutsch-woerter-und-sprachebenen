// Test von Wortnetz (K-14): Netze stimmen in sich, Lösung besteht, Fehler nicht, Meldungen ohne Platzhalter.
/// <reference types="vite-plus/client" />
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import artenRoh from "../data/verbindungsarten.yaml?raw";
import netzeRoh from "../data/wortschatz.yaml?raw";
import meldungen from "../data/meldungen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Netz, type Props } from "./Wortnetz.ts";

const netze: Netz[] = parse(netzeRoh);
const basis = { arten: parse(artenRoh), netze, texte: parse(meldungen) };
const faelle: Props[] = [
  { ...basis, modus: "verbinden", verbindungen: ["wortfeld", "keine"], mindestFremde: 2 },
  { ...basis, modus: "verbinden", verbindungen: ["synonym", "gegenwort", "keine"] },
  { ...basis, modus: "verbinden", verbindungen: ["oberbegriff", "unterbegriff", "keine"] },
  { ...basis, modus: "bedeutung", verbindungen: ["keine"] },
  { ...basis, modus: "einsetzen", verbindungen: ["keine"] },
];

const fertig = (s: string | undefined) => {
  expect(s).toBeTruthy();
  expect(s).not.toMatch(/[{}]/);
};

test("jeder Modus: Lösung richtig, falsche Antwort mit Meldung", () => {
  for (const props of faelle)
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(generate(seed, props)).toEqual(task);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      fertig(reason(task, wrong(task), props));
      fertig(reason(task, [], props));
      fertig(describe(task, props, "de").task);
      fertig(describe(task, props, "de").solution);
      if (props.modus !== "einsetzen") {
        expect(task.kandidaten).toHaveLength(6);
        expect(new Set(task.kandidaten.map((k) => k.wort)).size).toBe(6);
      } else expect(new Set(task.optionen).size).toBe(4);
    }
});

test("Wortfeld: etwa die Hälfte der Wörter passt nicht", () => {
  const zahlen = new Set<number>();
  for (let seed = 1; seed <= 100; seed++)
    zahlen.add(solution(generate(seed, faelle[0] as Props)).filter((v) => v === "keine").length);
  expect([...zahlen].sort((a, b) => a - b)).toEqual([2, 3]);
});

test("bedeutung: jede Bedeutung kommt mindestens zweimal vor", () => {
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, faelle[3] as Props);
    const gewaehlt = solution(task);
    for (const w of task.wahl.filter((a) => a.id !== "keine"))
      expect(gewaehlt.filter((v) => v === w.id).length).toBeGreaterThanOrEqual(2);
  }
});

test("bauen: jedes echte Wort aus den Angeboten zählt, anderes nicht", () => {
  const netz: Netz = {
    id: "spiel",
    kern: { wort: "spielen", art: "verb", stamm: "spiel", nach: "en" },
    bauteile: { vor: ["-", "vor"], nach: ["-", "en", "er"] },
    nachbarn: [
      { wort: "Spieler", art: "nomen", stamm: "spiel", nach: "er", verbindungen: [] },
      { wort: "vorspielen", art: "verb", stamm: "spiel", vor: "vor", nach: "en", verbindungen: [] },
    ],
  };
  const props: Props = { ...basis, netze: [netz], modus: "bauen", verbindungen: ["keine"], wortart: "nomen" };
  const task = generate(1, props);
  expect(check(task, solution(task))).toBe(true);
  expect(check(task, wrong(task))).toBe(false);
});
