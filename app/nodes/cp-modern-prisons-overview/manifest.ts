import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-prisons-overview",
  name: "Modern Prisons",
  date: {
    label: "1900-present",
    start: {
      year: 1900,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "How prison became the main punishment for serious crime and why people question whether it works.",
  links: {
    chronological: ["cp-modern-prison-problems"],
    teaching: ["cp-industrial-pentonville", "cp-modern-prison-problems", "cp-modern-borstals-youth"],
    topic: ["cp-industrial-pentonville", "cp-modern-prison-problems", "cp-modern-borstals-youth"],
  },
});
