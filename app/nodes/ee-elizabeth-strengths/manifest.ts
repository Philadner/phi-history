import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-elizabeth-strengths",
  name: "Elizabeth in 1558: Strengths",
  date: {
    label: "1558",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Elizabeth used education, image, and political skill to solve problems.",
  links: {
    chronological: ["ee-catholics-protestants"],
    teaching: ["ee-problems-1558", "ee-middle-way", "ee-government", "ee-key-people", "ee-support-for-settlement"],
    topic: ["ee-problems-1558", "ee-middle-way", "ee-government", "ee-key-people"],
  },
});
