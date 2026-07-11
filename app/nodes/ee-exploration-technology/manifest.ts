import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-exploration-technology",
  name: "Exploration Technology",
  date: {
    label: "1570-1603",
    start: {
      year: 1570,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How new ships and navigation tools helped Elizabethan explorers go further.",
  links: {
    chronological: ["ee-drake-circumnavigation"],
    teaching: ["ee-exploration-motives", "ee-drake-circumnavigation", "ee-raleigh-roanoke", "ee-drake-significance"],
    topic: ["ee-exploration-motives", "ee-drake-circumnavigation", "ee-raleigh-roanoke", "ee-drake-significance"],
  },
});
