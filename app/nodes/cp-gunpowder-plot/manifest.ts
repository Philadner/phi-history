import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-gunpowder-plot",
  name: "The Gunpowder Plot",
  date: {
    label: "1605",
    start: {
      year: 1605,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Catholic anger led to the Gunpowder Plot and harsh punishment for treason.",
  links: {
    chronological: ["cp-witchcraft-accusations"],
    teaching: ["cp-early-modern-heresy-treason", "cp-tudor-religious-rollercoaster", "cp-early-modern-bloody-code", "ee-ridolfi-plot", "ee-babington-plot", "ee-catholic-challenge"],
    topic: ["cp-early-modern-heresy-treason", "cp-tudor-religious-rollercoaster", "cp-early-modern-bloody-code"],
  },
});
