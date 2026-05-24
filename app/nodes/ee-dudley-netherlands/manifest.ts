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
    chronological: ["ee-spanish-armada"],
    teaching: ["ee-netherlands", "ee-road-to-war-spain", "ee-spanish-armada"],
    topic: ["ee-netherlands", "ee-road-to-war-spain", "ee-spanish-armada"],
  },
});
