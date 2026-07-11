import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-leisure",
  name: "Leisure",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "The games, sports, music, and dancing that Elizabethans enjoyed.",
  links: {
    chronological: ["ee-theatre-literature"],
    teaching: ["ee-theatre-literature", "ee-education", "ee-society-hierarchy", "ee-poverty-causes"],
    topic: ["ee-theatre-literature", "ee-education", "ee-society-hierarchy", "ee-poverty-causes"],
  },
});
