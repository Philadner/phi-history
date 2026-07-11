import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-government",
  name: "Elizabethan Government",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Elizabethan government worked through the court, Privy Council, Parliament, and local officials.",
  links: {
    chronological: ["ee-society-hierarchy"],
    teaching: ["ee-key-people", "ee-society-hierarchy", "ee-problems-1558", "ee-religious-settlement", "cp-early-modern-heresy-treason"],
    topic: ["ee-key-people", "ee-society-hierarchy", "ee-problems-1558", "ee-religious-settlement"],
  },
});
