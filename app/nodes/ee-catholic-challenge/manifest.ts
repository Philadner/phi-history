import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-catholic-challenge",
  name: "Catholic Challenge to the Settlement",
  date: {
    label: "1559-1603",
    start: {
      year: 1559,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Catholics, the Pope, and Catholic nobles challenged the Elizabethan settlement.",
  links: {
    chronological: ["ee-mary-queen-scots-threat"],
    teaching: ["ee-catholics-protestants", "ee-mary-queen-scots-threat", "ee-northern-earls-revolt", "cp-early-modern-heresy-treason", "cp-gunpowder-plot", "cp-tudor-religious-rollercoaster"],
    topic: ["ee-catholics-protestants", "ee-mary-queen-scots-threat", "ee-northern-earls-revolt"],
  },
});
