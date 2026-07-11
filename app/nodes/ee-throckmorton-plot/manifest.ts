import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-throckmorton-plot",
  name: "Throckmorton Plot",
  date: {
    label: "1583-1584",
    start: {
      year: 1583,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "A Catholic plot for rebellion in England backed by French and Spanish support.",
  links: {
    chronological: ["ee-babington-plot"],
    teaching: ["ee-ridolfi-plot", "ee-babington-plot", "ee-mary-queen-scots-threat", "ee-catholic-challenge", "cp-early-modern-heresy-treason"],
    topic: ["ee-ridolfi-plot", "ee-babington-plot", "ee-mary-queen-scots-threat", "ee-catholic-challenge"],
  },
});
