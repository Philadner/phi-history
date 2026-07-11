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
    chronological: ["ee-northern-earls-revolt"],
    teaching: ["ee-catholic-challenge", "ee-northern-earls-revolt", "ee-ridolfi-plot", "ee-babington-plot", "cp-early-modern-heresy-treason"],
    topic: ["ee-catholic-challenge", "ee-northern-earls-revolt", "ee-ridolfi-plot", "ee-babington-plot"],
  },
});
