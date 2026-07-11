import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-spanish-armada",
  name: "Spanish Armada",
  date: {
    label: "1588",
    start: {
      year: 1588,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How the Spanish Armada tried and failed to invade England.",
  links: {
    chronological: ["ee-armada-defeat-reasons"],
    teaching: ["ee-armada-defeat-reasons", "ee-road-to-war-spain", "ee-raid-of-cadiz", "ee-dudley-netherlands"],
    topic: ["ee-armada-defeat-reasons", "ee-road-to-war-spain", "ee-raid-of-cadiz", "ee-dudley-netherlands"],
  },
});
