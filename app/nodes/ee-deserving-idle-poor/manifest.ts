import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-deserving-idle-poor",
  name: "Deserving and Idle Poor",
  date: {
    label: "1558-1603",
    start: {
      year: 1558,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Elizabethans divided the poor into deserving and idle groups.",
  links: {
    chronological: ["ee-poor-laws"],
    teaching: ["ee-poverty-causes", "ee-poor-laws", "ee-society-hierarchy", "cp-early-modern-vagabonds", "cp-later-vagrancy", "cp-whitechapel-workhouse", "cp-early-modern-prisons-bridewell"],
    topic: ["ee-poverty-causes", "ee-poor-laws", "ee-society-hierarchy"],
  },
});
