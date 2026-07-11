import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-raleigh-failures",
  name: "Raleigh Failures",
  date: {
    label: "1584-1590",
    start: {
      year: 1584,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Why Raleigh's colonisation plans failed to create a lasting colony.",
  links: {
    chronological: [],
    teaching: ["ee-raleigh-roanoke", "ee-exploration-technology", "ee-exploration-motives", "ee-drake-significance"],
    topic: ["ee-raleigh-roanoke", "ee-exploration-technology", "ee-exploration-motives", "ee-drake-significance"],
  },
});
