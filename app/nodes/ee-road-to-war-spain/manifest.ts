import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-road-to-war-spain",
  name: "Road to War with Spain",
  date: {
    label: "1572-1585",
    start: {
      year: 1572,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "The main steps that pushed England and Spain towards war.",
  links: {
    chronological: ["ee-dudley-netherlands"],
    teaching: ["ee-drake-spain", "ee-netherlands", "ee-dudley-netherlands", "ee-raid-of-cadiz", "ee-mary-execution"],
    topic: ["ee-drake-spain", "ee-netherlands", "ee-dudley-netherlands", "ee-raid-of-cadiz"],
  },
});
