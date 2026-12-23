/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { parse } from "yaml";
import daten from "../data/sprachen.yaml?raw";
import meldungen from "../data/sprachen-texte.yaml?raw";
import { check, generate, reason, solution, worte, wrong, type Aufgabe, type Meldung } from "./Sprachvergleich.ts";

const aufgaben = parse(daten) as Aufgabe[];
const texte = parse(meldungen) as Meldung[];
const gruppen = [...new Set(aufgaben.map((a) => a.gruppe))];
const seeds = Array.from({ length: 200 }, (_, i) => i);

describe("Sprachvergleich", () => {
  it("nimmt für jede Gruppe und jeden Seed die Lösung an und eine falsche Antwort nicht", () => {
    for (const gruppe of gruppen)
      for (const seed of seeds) {
        const props = { gruppe, aufgaben, texte };
        const task = generate(seed, props);
        expect(check(task, solution(task))).toBe(true);
        expect(check(task, wrong(task))).toBe(false);
        expect(reason(task, wrong(task), props)).toBeTruthy();
        expect(reason(task, solution(task), props)).toBeUndefined();
      }
  });

  it("hat zu jeder Aufgabe passende Daten", () => {
    for (const a of aufgaben) {
      for (const z of a.zeilen) {
        if (z.glosse) expect(z.glosse.split(" "), `${a.id} ${z.sprache}`).toHaveLength(worte(z).length);
        if (z.ziel)
          expect(solution({ aufgabe: { ...a, zeilen: [z] }, optionen: [] }).auswahl).toHaveLength(z.ziel.length);
      }
      if (a.modus === "waehlen") expect(new Set(a.wahl).size, a.id).toBe(3);
      else expect(solution({ aufgabe: a, optionen: [] }).auswahl.length, a.id).toBeGreaterThan(0);
    }
  });

  it("verlangt genau die gesuchten Wörter", () => {
    const task = generate(1, { gruppe: "verb", aufgaben, texte });
    const richtig = solution(task).auswahl;
    expect(check(task, { auswahl: richtig.slice(1) })).toBe(false);
    expect(check(task, { auswahl: [...richtig, "1:0"] })).toBe(false);
  });

  it("zeigt die richtige Antwort nicht immer an derselben Stelle", () => {
    const plaetze = seeds.map((seed) => {
      const task = generate(seed, { gruppe: "freunde", aufgaben, texte });
      return task.optionen.indexOf(solution(task).auswahl[0] ?? "");
    });
    for (const platz of [0, 1, 2]) expect(plaetze.filter((p) => p === platz).length).toBeGreaterThan(40);
  });
});
