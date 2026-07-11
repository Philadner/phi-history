import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-poor-laws",
  name: "Poor Laws",
  date: {
    label: "1563-1576",
    start: {
      year: 1563,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "The laws that tried to manage poverty and vagabonds in Elizabethan England.",
  links: {
    chronological: ["ee-exploration-motives"],
    teaching: ["ee-poverty-causes", "ee-deserving-idle-poor", "ee-government", "cp-early-modern-vagabonds", "cp-later-vagrancy", "cp-whitechapel-workhouse", "cp-early-modern-prisons-bridewell"],
    topic: ["ee-poverty-causes", "ee-deserving-idle-poor", "ee-government", "ee-society-hierarchy"],
  },
});
