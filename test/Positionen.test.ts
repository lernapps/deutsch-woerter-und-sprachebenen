// Die richtige Option steht nicht immer an derselben Stelle (die Runtime mischt Auswahlfragen nicht zuverlässig).
/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { parse } from "yaml";

const dateien = import.meta.glob<string>(["../src/**/*.yaml", "!../src/data/**"], {
  query: "?raw",
  import: "default",
  eager: true,
});

interface Block {
  type?: string;
  id?: string;
  options?: { correct: boolean }[];
  blocks?: Block[];
}

const alle = (blocks: Block[] = []): Block[] => blocks.flatMap((b) => [b, ...alle(b.blocks)]);

const fragen = Object.values(dateien).flatMap((inhalt) =>
  alle((parse(inhalt) as { blocks?: Block[] }).blocks).filter((b) => b.type === "single-choice"),
);

describe("Stelle der richtigen Option", () => {
  it("verteilt sich: keine Stelle hat mehr als die Hälfte der Lösungen", () => {
    const stellen = fragen.map((f) => f.options?.findIndex((o) => o.correct) ?? -1);
    for (const stelle of new Set(stellen)) {
      const anteil = stellen.filter((s) => s === stelle).length / stellen.length;
      expect(anteil, `Stelle ${stelle + 1} bei ${stellen.join(", ")}`).toBeLessThanOrEqual(0.5);
    }
  });
});
