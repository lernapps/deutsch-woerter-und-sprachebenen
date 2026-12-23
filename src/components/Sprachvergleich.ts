// Sprachvergleich, zuerst gebaut in lernapps/deutsch-woerter-und-sprachebenen (E07, lernapps/apps#1482).
// Die Logik: reine Funktionen nach dem Vertrag der Übungskomponenten. Alle Aufgaben stehen als geprüfte Zeilen in
// src/data/sprachen.yaml; der Generator wählt eine aus und mischt nur die Antworten.
import { text, zufall } from "./Zufall.ts";

export interface Zeile {
  sprache: string;
  /** Das Kürzel für `lang`, zum Beispiel "en". */
  code: string;
  /** Die Wörter, durch Leerzeichen getrennt. */
  worte: string;
  /** Wort für Wort auf Deutsch, gleich viele Teile wie `worte`. */
  glosse?: string;
  /** "ja": Die Zeile ist zum Vergleichen da und lässt sich nicht antippen. */
  fest?: string;
  /** `markieren`: die gesuchten Wörter dieser Zeile, ohne Satzzeichen. */
  ziel?: string[];
}

export interface Aufgabe {
  id: string;
  gruppe: string;
  modus: "markieren" | "waehlen";
  frage: string;
  zeilen: Zeile[];
  /** `waehlen`: die Antworten; die erste ist richtig, die Anzeige mischt sie. */
  wahl?: string[];
  grund: string;
}

export interface Meldung {
  id: string;
  text: string;
}

export interface SprachvergleichProps {
  gruppe: string;
  aufgaben: Aufgabe[];
  texte: Meldung[];
}

export interface Task {
  aufgabe: Aufgabe;
  /** `waehlen`: die Antworten in gezeigter Reihenfolge. */
  optionen: string[];
}

/** `markieren`: "Zeile:Wort" je markiertem Wort. `waehlen`: der Text der gewählten Antwort. */
export interface Answer {
  auswahl: string[];
}

export const worte = (zeile: Zeile): string[] => zeile.worte.split(" ");
const ohneZeichen = (wort: string) => wort.replace(/[.,!?„“"]/g, "");

export function generate(seed: number, props: SprachvergleichProps): Task {
  const next = zufall(seed);
  const vorrat = props.aufgaben.filter((a) => a.gruppe === props.gruppe);
  if (!vorrat.length) throw new Error(`Keine Aufgabe in der Gruppe ${props.gruppe}`);
  const aufgabe = next.wahl(vorrat);
  return { aufgabe, optionen: next.mische(aufgabe.wahl ?? []) };
}

export function solution(task: Task): Answer {
  const { aufgabe } = task;
  if (aufgabe.modus === "waehlen") return { auswahl: [aufgabe.wahl?.[0] ?? ""] };
  return {
    auswahl: aufgabe.zeilen.flatMap((z, i) =>
      worte(z).flatMap((w, k) => (z.ziel?.includes(ohneZeichen(w)) ? [`${i}:${k}`] : [])),
    ),
  };
}

export function check(task: Task, answer: Answer): boolean {
  const richtig = solution(task).auswahl;
  const gewaehlt = new Set(answer.auswahl);
  return gewaehlt.size === richtig.length && richtig.every((r) => gewaehlt.has(r));
}

export function wrong(task: Task): Answer {
  const richtig = solution(task).auswahl;
  const { aufgabe } = task;
  if (aufgabe.modus === "waehlen") return { auswahl: [task.optionen.find((o) => o !== richtig[0]) ?? ""] };
  const alle = aufgabe.zeilen.flatMap((z, i) => (z.fest ? [] : worte(z).map((_, k) => `${i}:${k}`)));
  return { auswahl: [alle.find((a) => !richtig.includes(a)) ?? ""] };
}

const zeige = (z: Zeile) => `${z.sprache}: „${z.worte}“`;

/** Die Zeile mit dem ersten Fehler, neben der ersten (deutschen) Zeile. */
function nebeneinander(task: Task, answer: Answer): string {
  const { zeilen } = task.aufgabe;
  const richtig = solution(task).auswahl;
  const fehler =
    answer.auswahl.find((a) => !richtig.includes(a)) ?? richtig.find((r) => !answer.auswahl.includes(r)) ?? "1:0";
  const i = task.aufgabe.modus === "markieren" ? Number(fehler.split(":")[0]) : 1;
  const wahl = [...new Set([zeilen[0], zeilen[i] ?? zeilen[1]])];
  return wahl.flatMap((z) => (z ? [zeige(z)] : [])).join(" · ");
}

export function reason(task: Task, answer: Answer, props: SprachvergleichProps, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const { aufgabe } = task;
  const teile = [aufgabe.grund, nebeneinander(task, answer)];
  if (aufgabe.modus === "markieren") {
    const richtig = solution(task).auswahl;
    const zuviel = answer.auswahl.filter((a) => !richtig.includes(a)).length;
    const fehlt = richtig.filter((r) => !answer.auswahl.includes(r)).length;
    teile.unshift(text(props.texte, "zaehlung", { zuviel: String(zuviel), fehlt: String(fehlt) }));
  }
  return teile.join(" ");
}

export function unanswered(props: SprachvergleichProps, _lang?: string): string {
  return text(props.texte, "leer");
}

export function describe(task: Task, _props: SprachvergleichProps, _lang: string): { task: string; solution: string } {
  const { aufgabe } = task;
  const zeilen = aufgabe.zeilen.map((z) => `${zeige(z)}${z.glosse ? ` (Wort für Wort: ${z.glosse})` : ""}`).join("\n");
  const optionen = task.optionen.length ? `\n\n${task.optionen.map((o, i) => `${i + 1}. ${o}`).join("\n")}` : "";
  const loesung = solution(task).auswahl.map((a) => {
    if (aufgabe.modus === "waehlen") return a;
    const [i, k] = a.split(":").map(Number);
    const z = aufgabe.zeilen[i ?? 0];
    return z ? `${z.sprache}: ${ohneZeichen(worte(z)[k ?? 0] ?? "")}` : a;
  });
  return {
    task: `${aufgabe.frage}\n\n${zeilen}${optionen}`,
    solution: `${loesung.join(", ").replace(/\.$/, "")}. ${aufgabe.grund}`,
  };
}

export const about = {
  task: "Eine Tabelle mit demselben Wort oder Satz in mehreren Sprachen und eine Frage dazu. Das Kind tippt Wörter an oder wählt eine Antwort, dann drückt es „Prüfen“.",
  answer: "Die angetippten Wörter oder die gewählte Antwort.",
  correct:
    "Beim Antippen müssen genau die gesuchten Wörter gewählt sein. Unter fremden Sätzen steht Wort für Wort, was sie auf Deutsch heißen.",
  mistakes: [
    "Ein fremdes Wort nach dem deutschen Klang gedeutet, zum Beispiel englisch „gift“ als Gift.",
    "Das Verb dort gesucht, wo es im Deutschen steht.",
    "Vom deutschen Artikel auf das Geschlecht in einer anderen Sprache geschlossen.",
  ],
};
