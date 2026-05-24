import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-early-modern-heresy-treason",
  name: "Heresy and Treason",
  date: {
    label: "1530s-1600s",
    start: {
      year: 1530,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How religious change made heresy and treason more closely linked.",
  links: {
    chronological: ["cp-henry-viii-reformation"],
    teaching: ["cp-henry-viii-reformation", "cp-tudor-religious-rollercoaster", "cp-gunpowder-plot", "ee-catholics-protestants", "ee-catholic-challenge", "ee-mary-execution"],
    topic: ["cp-henry-viii-reformation", "cp-tudor-religious-rollercoaster", "cp-gunpowder-plot"],
  },
});
