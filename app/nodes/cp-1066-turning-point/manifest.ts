import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-1066-turning-point",
  name: "1066 Turning Point",
  date: {
    label: "1066",
    start: {
      year: 1066,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "Why 1066 changed power and authority in England.",
  links: {
    chronological: ["cp-norman-authority"],
    teaching: ["cp-saxon-punishments", "cp-norman-authority", "cp-norman-castles"],
    topic: ["cp-saxon-punishments", "cp-norman-authority", "cp-norman-castles"],
  },
});
