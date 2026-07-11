import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-poverty-causes",
  name: "Causes of Poverty",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Why poverty grew in Elizabethan England.",
  links: {
    chronological: ["ee-deserving-idle-poor"],
    teaching: ["ee-deserving-idle-poor", "ee-poor-laws", "ee-society-hierarchy", "cp-early-modern-vagabonds", "cp-later-vagrancy", "cp-whitechapel-workhouse", "cp-early-modern-law-enforcement"],
    topic: ["ee-deserving-idle-poor", "ee-poor-laws", "ee-society-hierarchy"],
  },
});
