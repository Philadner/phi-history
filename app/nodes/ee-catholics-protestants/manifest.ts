import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-catholics-protestants",
  name: "Catholics and Protestants",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "The main differences between Catholic and Protestant belief in Elizabethan England.",
  links: {
    chronological: ["ee-religious-settlement"],
    teaching: ["ee-religious-settlement", "ee-catholic-challenge", "ee-middle-way", "cp-henry-viii-reformation", "cp-tudor-religious-rollercoaster", "cp-early-modern-heresy-treason"],
    topic: ["ee-religious-settlement", "ee-catholic-challenge", "ee-middle-way"],
  },
});
