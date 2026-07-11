import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-acts-of-supremacy-uniformity",
  name: "Acts of Supremacy and Uniformity",
  date: {
    label: "1559",
    start: {
      year: 1559,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "The two main laws that set up the Elizabethan religious settlement.",
  links: {
    chronological: ["ee-middle-way"],
    teaching: ["ee-religious-settlement", "ee-middle-way", "ee-support-for-settlement", "ee-catholics-protestants", "cp-early-modern-heresy-treason"],
    topic: ["ee-religious-settlement", "ee-middle-way", "ee-support-for-settlement", "ee-catholics-protestants"],
  },
});
