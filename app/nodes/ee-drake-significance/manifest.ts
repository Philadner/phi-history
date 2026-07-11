import { defineHistoryNode } from "@/app/data/history-types";

export const node = defineHistoryNode({
  id: "ee-drake-significance",
  name: "Drake Significance",
  date: {
    label: "1580-1588",
    start: {
      year: 1580,
      month: 1,
      day: 1,
    },
  },
  theme: "elizabethan-england",
  summary: "Why Drake mattered to Elizabethan England.",
  links: {
    chronological: ["ee-raleigh-roanoke"],
    teaching: ["ee-drake-circumnavigation", "ee-drake-spain", "ee-raleigh-roanoke", "ee-spanish-armada"],
    topic: ["ee-drake-circumnavigation", "ee-drake-spain", "ee-raleigh-roanoke", "ee-spanish-armada"],
  },
});
