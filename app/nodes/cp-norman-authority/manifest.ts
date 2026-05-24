import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-norman-authority",
  name: "Norman Authority",
  date: {
    label: "1066-1087",
    start: {
      year: 1066,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How William increased central authority after the Norman Conquest.",
  links: {
    chronological: ["cp-norman-castles"],
    teaching: ["cp-1066-turning-point", "cp-norman-castles", "cp-norman-feudal-system"],
    topic: ["cp-1066-turning-point", "cp-norman-castles", "cp-norman-feudal-system"],
  },
});
