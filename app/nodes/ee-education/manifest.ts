import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-education",
  name: "Education",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How education worked for different groups in Elizabethan England.",
  links: {
    chronological: ["ee-leisure"],
    teaching: ["ee-society-hierarchy", "ee-leisure", "ee-theatre-literature", "ee-poverty-causes"],
    topic: ["ee-society-hierarchy", "ee-leisure", "ee-theatre-literature", "ee-poverty-causes"],
  },
});
