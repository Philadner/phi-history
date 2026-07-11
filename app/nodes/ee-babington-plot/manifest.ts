import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-babington-plot",
  name: "Babington Plot",
  date: {
    label: "1586",
    start: {
      year: 1586,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "The Babington Plot was the final plot that led directly to Mary, Queen of Scots being executed.",
  links: {
    chronological: ["ee-mary-execution"],
    teaching: ["ee-throckmorton-plot", "ee-mary-execution", "ee-mary-queen-scots-threat", "ee-catholic-challenge", "cp-gunpowder-plot"],
    topic: ["ee-throckmorton-plot", "ee-mary-execution", "ee-mary-queen-scots-threat", "ee-catholic-challenge"],
  },
});
