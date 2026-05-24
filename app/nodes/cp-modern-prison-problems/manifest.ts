import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "cp-modern-prison-problems",
  name: "Modern Prison Problems",
  date: {
    label: "1947-present",
    start: {
      year: 1947,
      month: 1,
      day: 1,
    },
  },
  theme: "crime-and-punishment",
  summary: "The problems that modern prisons face, including overcrowding, violence and high reoffending.",
  links: {
    chronological: ["cp-modern-borstals-youth"],
    teaching: ["cp-modern-prisons-overview", "cp-industrial-pentonville", "cp-modern-non-custodial-punishments"],
    topic: ["cp-modern-prisons-overview", "cp-industrial-pentonville", "cp-modern-non-custodial-punishments"],
  },
});
