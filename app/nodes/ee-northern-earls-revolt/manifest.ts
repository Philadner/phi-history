import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-northern-earls-revolt",
  name: "Northern Earls Revolt",
  date: {
    label: "1569",
    start: {
      year: 1569,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Why Catholic nobles in the north revolted against Elizabeth in 1569.",
  links: {
    chronological: ["ee-northern-earls-significance"],
    teaching: ["ee-northern-earls-significance", "ee-catholic-challenge", "ee-mary-queen-scots-threat", "ee-ridolfi-plot", "cp-gunpowder-plot"],
    topic: ["ee-northern-earls-significance", "ee-catholic-challenge", "ee-mary-queen-scots-threat", "ee-ridolfi-plot"],
  },
});
