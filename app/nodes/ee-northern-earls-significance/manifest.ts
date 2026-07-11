import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-northern-earls-significance",
  name: "Northern Earls Significance",
  date: {
    label: "1569-1570",
    start: {
      year: 1569,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Why the Northern Earls Revolt mattered and how Elizabeth responded.",
  links: {
    chronological: ["ee-ridolfi-plot"],
    teaching: ["ee-northern-earls-revolt", "ee-ridolfi-plot", "ee-catholic-challenge", "ee-mary-queen-scots-threat", "cp-early-modern-heresy-treason"],
    topic: ["ee-northern-earls-revolt", "ee-ridolfi-plot", "ee-catholic-challenge", "ee-mary-queen-scots-threat"],
  },
});
