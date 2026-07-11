import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-armada-defeat-reasons",
  name: "Armada Defeat Reasons",
  date: {
    label: "1588",
    start: {
      year: 1588,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "The main reasons England defeated the Spanish Armada.",
  links: {
    chronological: [],
    teaching: ["ee-spanish-armada", "ee-road-to-war-spain", "ee-raid-of-cadiz", "ee-dudley-netherlands"],
    topic: ["ee-spanish-armada", "ee-road-to-war-spain", "ee-raid-of-cadiz", "ee-dudley-netherlands"],
  },
});
