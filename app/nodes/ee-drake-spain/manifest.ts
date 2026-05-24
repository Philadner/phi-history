import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-drake-spain",
  name: "Drake and Spain",
  date: {
    label: "1571-1588",
    start: {
      year: 1571,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Francis Drake increased tension between England and Spain.",
  links: {
    chronological: ["ee-netherlands"],
    teaching: ["ee-road-to-war-spain", "ee-drake-circumnavigation", "ee-raid-of-cadiz", "cp-early-modern-smuggling", "cp-industrial-smuggling"],
    topic: ["ee-road-to-war-spain", "ee-drake-circumnavigation", "ee-raid-of-cadiz"],
  },
});
