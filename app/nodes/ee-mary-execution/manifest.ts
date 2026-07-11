import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-mary-execution",
  name: "Mary Execution",
  date: {
    label: "1587",
    start: {
      year: 1587,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Why Mary, Queen of Scots was executed and why many people argued about the decision.",
  links: {
    chronological: ["ee-drake-spain"],
    teaching: ["ee-babington-plot", "ee-road-to-war-spain", "ee-spanish-armada", "cp-early-modern-heresy-treason", "cp-gunpowder-plot"],
    topic: ["ee-babington-plot", "ee-road-to-war-spain", "ee-spanish-armada", "ee-mary-queen-scots-threat"],
  },
});
