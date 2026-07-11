import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-problems-1558",
  name: "Elizabeth in 1558: Problems",
  date: {
    label: "1558",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "The main problems Elizabeth faced when she became queen in 1558.",
  links: {
    chronological: ["ee-elizabeth-strengths"],
    teaching: ["ee-elizabeth-strengths", "ee-religious-settlement", "ee-government", "ee-catholics-protestants", "ee-key-people"],
    topic: ["ee-elizabeth-strengths", "ee-religious-settlement", "ee-government", "ee-catholics-protestants"],
  },
});
