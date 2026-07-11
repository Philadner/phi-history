import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-raid-of-cadiz",
  name: "Raid of Cadiz",
  date: {
    label: "1587",
    start: {
      year: 1587,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Drake attacked Cadiz and damaged Spanish plans for the Armada.",
  links: {
    chronological: ["ee-spanish-armada"],
    teaching: ["ee-road-to-war-spain", "ee-dudley-netherlands", "ee-spanish-armada", "ee-drake-spain"],
    topic: ["ee-road-to-war-spain", "ee-dudley-netherlands", "ee-spanish-armada", "ee-drake-spain"],
  },
});
