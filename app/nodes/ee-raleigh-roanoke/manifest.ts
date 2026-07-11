import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-raleigh-roanoke",
  name: "Raleigh and Roanoke",
  date: {
    label: "1584-1590",
    start: {
      year: 1584,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "How Raleigh tried to start a colony at Roanoke.",
  links: {
    chronological: ["ee-raleigh-failures"],
    teaching: ["ee-raleigh-failures", "ee-exploration-motives", "ee-exploration-technology", "ee-drake-significance"],
    topic: ["ee-raleigh-failures", "ee-exploration-motives", "ee-exploration-technology", "ee-drake-significance"],
  },
});
