import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-norman-feudal-system",
  name: "Norman Feudal System",
  date: {
    label: "1066-1087",
    start: {
      year: 1066,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How land, loyalty, soldiers, and taxes worked in the Norman Feudal System.",
  links: {
    chronological: ["cp-norman-murdrum"],
    teaching: ["cp-norman-authority", "cp-norman-castles", "cp-norman-murdrum"],
    topic: ["cp-norman-authority", "cp-norman-castles", "cp-norman-murdrum"],
  },
});
