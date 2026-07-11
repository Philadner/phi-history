import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-dudley-netherlands",
  name: "Dudley in the Netherlands",
  date: {
    label: "1585-1587",
    start: {
      year: 1585,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Why Robert Dudley failed to succeed in the Netherlands.",
  links: {
    chronological: ["ee-raid-of-cadiz"],
    teaching: ["ee-netherlands", "ee-road-to-war-spain", "ee-raid-of-cadiz", "ee-spanish-armada", "ee-drake-spain"],
    topic: ["ee-netherlands", "ee-road-to-war-spain", "ee-raid-of-cadiz", "ee-spanish-armada"],
  },
});
