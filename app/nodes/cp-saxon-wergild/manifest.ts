import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-saxon-wergild",
  name: "Saxon Wergild",
  date: {
    label: "1000-1066",
    start: {
      year: 1000,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How Saxons used fines and compensation to punish crime.",
  links: {
    chronological: ["cp-saxon-punishments"],
    teaching: ["cp-saxon-trials", "cp-saxon-punishments", "cp-norman-murdrum"],
    topic: ["cp-saxon-trials", "cp-saxon-punishments", "cp-norman-murdrum"],
  },
});
