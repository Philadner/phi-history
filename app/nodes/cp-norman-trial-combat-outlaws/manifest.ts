import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-norman-trial-combat-outlaws",
  name: "Trial by Combat and Outlaws",
  date: {
    label: "1066-1500",
    start: {
      year: 1066,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Trial by combat, outlaws, and the Folville gang in the later Middle Ages.",
  links: {
    chronological: ["cp-later-henry-ii-reforms"],
    teaching: ["cp-saxon-trials", "cp-norman-forest-laws", "cp-later-henry-ii-reforms"],
    topic: ["cp-saxon-trials", "cp-norman-forest-laws", "cp-later-henry-ii-reforms"],
  },
});
