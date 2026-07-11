import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-religious-settlement",
  name: "The Religious Settlement",
  date: {
    label: "1559",
    start: {
      year: 1559,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Elizabeth created a new church settlement in 1559.",
  links: {
    chronological: ["ee-acts-of-supremacy-uniformity"],
    teaching: ["ee-acts-of-supremacy-uniformity", "ee-middle-way", "ee-support-for-settlement", "ee-catholic-challenge", "cp-elizabeth-religious-settlement"],
    topic: ["ee-acts-of-supremacy-uniformity", "ee-middle-way", "ee-support-for-settlement", "ee-catholics-protestants"],
  },
});
