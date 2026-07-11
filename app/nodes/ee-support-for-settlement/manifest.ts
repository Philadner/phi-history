import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-support-for-settlement",
  name: "Support for the Settlement",
  date: {
    label: "1559-1603",
    start: {
      year: 1559,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Elizabeth won support for the Religious Settlement through rules, ritual, and propaganda.",
  links: {
    chronological: ["ee-catholic-challenge"],
    teaching: ["ee-religious-settlement", "ee-acts-of-supremacy-uniformity", "ee-middle-way", "ee-catholic-challenge", "cp-elizabeth-religious-settlement"],
    topic: ["ee-religious-settlement", "ee-acts-of-supremacy-uniformity", "ee-middle-way", "ee-catholic-challenge"],
  },
});
