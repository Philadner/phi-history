import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-society-hierarchy",
  name: "Elizabethan Society and Hierarchy",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Elizabethan society was organised by rank, wealth, and duty.",
  links: {
    chronological: ["ee-problems-1558"],
    teaching: ["ee-government", "ee-education", "ee-poverty-causes", "ee-deserving-idle-poor", "ee-poor-laws"],
    topic: ["ee-government", "ee-education", "ee-poverty-causes", "ee-poor-laws"],
  },
});
