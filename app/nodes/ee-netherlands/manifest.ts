import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-netherlands",
  name: "The Netherlands",
  date: {
    label: "1572-1585",
    start: {
      year: 1572,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How the Netherlands became a major reason for war between England and Spain.",
  links: {
    chronological: ["ee-road-to-war-spain"],
    teaching: ["ee-road-to-war-spain", "ee-dudley-netherlands", "ee-spanish-armada", "ee-drake-spain"],
    topic: ["ee-road-to-war-spain", "ee-dudley-netherlands", "ee-spanish-armada", "ee-drake-spain"],
  },
});
