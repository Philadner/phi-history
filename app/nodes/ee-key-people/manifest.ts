import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-key-people",
  name: "Key People in Elizabethan England",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Key people who shaped Elizabethan England, including Elizabeth, Cecil, Drake, Dudley, Philip II, and Mary.",
  links: {
    chronological: ["ee-government"],
    teaching: ["ee-elizabeth-overview", "ee-government", "ee-elizabeth-strengths", "ee-mary-queen-scots-threat", "ee-drake-significance"],
    topic: ["ee-government", "ee-elizabeth-strengths", "ee-mary-queen-scots-threat", "ee-drake-significance"],
  },
});
