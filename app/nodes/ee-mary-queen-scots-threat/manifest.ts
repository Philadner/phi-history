import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-mary-queen-scots-threat",
  name: "Mary Queen of Scots Threat",
  date: {
    label: "1560-1568",
    start: {
      year: 1560,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Why Mary Queen of Scots was such a serious threat to Elizabeth.",
  links: {
    chronological: ["ee-middle-way"],
    teaching: ["ee-catholic-challenge", "ee-babington-plot", "ee-mary-execution", "cp-early-modern-heresy-treason", "cp-gunpowder-plot"],
    topic: ["ee-catholic-challenge", "ee-babington-plot", "ee-mary-execution"],
  },
});
