import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-elizabeth-overview",
  name: "Elizabethan England Overview",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "An overview of Elizabethan England, including government, religion, society, and threats.",
  links: {
    chronological: ["ee-key-people"],
    teaching: ["ee-problems-1558", "ee-key-people", "ee-government", "ee-religious-settlement", "ee-catholic-challenge"],
    topic: ["ee-problems-1558", "ee-key-people", "ee-government", "ee-religious-settlement"],
  },
});
