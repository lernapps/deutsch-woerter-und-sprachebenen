<!--
  Sprachvergleich, zuerst gebaut in lernapps/deutsch-woerter-und-sprachebenen (E07).
  Nur die Eingabe: „Prüfen“, Rückmeldung und „Lösung zeigen“ zeichnet die Runtime. Gewählt heißt Rahmen und „➜“.
-->
<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import { generate, worte, type Answer, type SprachvergleichProps } from "./Sprachvergleich.ts";

const props = defineProps<SprachvergleichProps & { seed: number; checked?: boolean }>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();
const id = useId();

const task = computed(() => generate(props.seed, props));
const auswahl = ref<string[]>([]);
watch(
  () => props.seed,
  () => (auswahl.value = []),
);

const melde = () => emit("answer", auswahl.value.length ? { auswahl: [...auswahl.value] } : undefined);
const tippe = (schluessel: string) => {
  auswahl.value = auswahl.value.includes(schluessel)
    ? auswahl.value.filter((a) => a !== schluessel)
    : [...auswahl.value, schluessel];
  melde();
};
const waehle = (option: string) => {
  auswahl.value = [option];
  melde();
};
const glossen = (g: string | undefined) => g?.split(" ") ?? [];
</script>

<template>
  <div class="vergleich">
    <p class="frage">{{ task.aufgabe.frage }}</p>
    <table>
      <tbody>
        <tr v-for="(zeile, i) in task.aufgabe.zeilen" :key="`${seed}-${i}`">
          <th scope="row">{{ zeile.sprache }}</th>
          <td>
            <span class="worte">
              <span v-for="(wort, k) in worte(zeile)" :key="k" class="teil">
                <button
                  v-if="task.aufgabe.modus === 'markieren' && !zeile.fest"
                  type="button"
                  :lang="zeile.code"
                  :aria-pressed="auswahl.includes(`${i}:${k}`)"
                  @click="tippe(`${i}:${k}`)"
                >
                  {{ auswahl.includes(`${i}:${k}`) ? "➜ " : "" }}{{ wort }}
                </button>
                <span v-else class="wort" :lang="zeile.code">{{ wort }}</span>
                <span v-if="zeile.glosse" class="gloss">{{ glossen(zeile.glosse)[k] }}</span>
              </span>
            </span>
          </td>
        </tr>
      </tbody>
    </table>

    <fieldset v-if="task.aufgabe.modus === 'waehlen'">
      <legend class="nur-vorlesen">{{ task.aufgabe.frage }}</legend>
      <label v-for="option in task.optionen" :key="option" :class="{ gewaehlt: auswahl[0] === option }">
        <input type="radio" :name="`${id}-${seed}`" :checked="auswahl[0] === option" @change="waehle(option)" />
        <span v-if="auswahl[0] === option" aria-hidden="true">➜</span>
        <span>{{ option }}</span>
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.frage {
  font-weight: 700;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin: 0 0 0.75rem;
}
th,
td {
  border-bottom: 1px solid var(--page-border);
  padding: 0.35rem 0.25rem;
  text-align: left;
  vertical-align: top;
}
th {
  font-size: 0.85rem;
  padding-top: 0.75rem;
}
.worte {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}
.teil {
  display: flex;
  flex-direction: column;
  align-items: center;
}
button,
.wort {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  min-width: 2.75rem;
}
button {
  border: 2px solid var(--page-border);
  border-radius: 0.3rem;
  background: var(--page-background);
  color: inherit;
  font: inherit;
}
button[aria-pressed="true"] {
  border: 4px solid var(--page-accent);
}
.gloss {
  font-size: 0.75rem;
  color: var(--page-muted);
}
fieldset {
  display: grid;
  gap: 0.5rem;
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
}
label {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.3rem;
  padding: 0.35rem 0.6rem;
  cursor: pointer;
}
label.gewaehlt {
  border: 4px solid var(--page-accent);
}
label:focus-within {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}
input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.nur-vorlesen {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
