import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-theatre-literature",
  name: "Theatre and Literature",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How theatre and literature became more popular in Elizabethan England.",
  links: {
    chronological: ["ee-poverty-causes"],
    teaching: ["ee-leisure", "ee-education", "ee-poverty-causes", "ee-society-hierarchy"],
    topic: ["ee-leisure", "ee-education", "ee-poverty-causes", "ee-society-hierarchy"],
  },
});
