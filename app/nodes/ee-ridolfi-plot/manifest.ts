import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-ridolfi-plot",
  name: "Ridolfi Plot",
  date: {
    label: "1571-1572",
    start: {
      year: 1571,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Ridolfi tried to build support for a Catholic invasion of England.",
  links: {
    chronological: ["ee-throckmorton-plot"],
    teaching: ["ee-northern-earls-significance", "ee-throckmorton-plot", "ee-mary-queen-scots-threat", "ee-catholic-challenge", "cp-gunpowder-plot"],
    topic: ["ee-northern-earls-significance", "ee-throckmorton-plot", "ee-mary-queen-scots-threat", "ee-catholic-challenge"],
  },
});
